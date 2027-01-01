const express = require('express');
const { cleanString } = require('../middleware/security');

const WMO_MAP = {
  0: ['Clear Sky', '☀️'],
  1: ['Mainly Clear', '🌤️'],
  2: ['Partly Cloudy', '⛅'],
  3: ['Overcast', '☁️'],
  45: ['Fog / Mist', '🌫️'],
  48: ['Dense Mist', '🌫️'],
  51: ['Light Drizzle', '🌦️'],
  53: ['Moderate Drizzle', '🌦️'],
  55: ['Heavy Drizzle', '🌧️'],
  61: ['Light Rain', '🌧️'],
  63: ['Moderate Rain', '🌧️'],
  65: ['Heavy Rain', '⛈️'],
  71: ['Light Snow', '❄️'],
  73: ['Snowfall', '❄️'],
  75: ['Heavy Snow', '🌨️'],
  80: ['Rain Showers', '🌦️'],
  81: ['Heavy Showers', '🌧️'],
  82: ['Violent Showers', '⛈️'],
  95: ['Thunderstorm', '⛈️'],
  96: ['Thunderstorm w/ Hail', '⛈️'],
  99: ['Severe Thunderstorm', '⛈️'],
};

const WEATHER_CACHE = new Map();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

function weatherVerdict(temp, code, rainProb) {
  if ([95, 96, 99, 65, 82].includes(code)) {
    return 'Active rain/storms right now — prioritize indoor museums, cafés, and palace interiors.';
  }
  if ([51, 53, 55, 61, 63, 80, 81].includes(code) || (rainProb != null && rainProb >= 60)) {
    return 'Rain likely — carry a compact umbrella or raincoat and enjoy misty scenery.';
  }
  if (temp <= 10) {
    return 'Crisp cold weather — pack warm layers, gloves, and enjoy cozy local tea & sunshine!';
  }
  if (temp >= 34) {
    return 'Hot right now — explore outdoor landmarks early morning (before 10 AM) and after 4:30 PM.';
  }
  if (temp >= 18 && temp <= 29) {
    return 'Pleasant sightseeing weather right now — ideal for walking tours, forts, and sunset spots!';
  }
  return 'Comfortable travel conditions — check evening temperatures before heading out.';
}

function createWeatherRouter(db) {
  const router = express.Router();

  router.get('/weather/:slugOrId', async (req, res) => {
    const param = cleanString(req.params.slugOrId, 120);
    const place = db
      .prepare('SELECT id, city, slug, lat, lng, best_season FROM places WHERE slug = ? OR CAST(id AS TEXT) = ?')
      .get(param.toLowerCase(), param);

    if (!place) {
      return res.status(404).json({ error: 'Destination not found.' });
    }
    if (typeof place.lat !== 'number' || typeof place.lng !== 'number') {
      return res.json({ available: false, reason: 'Coordinates unavailable for this destination.' });
    }

    const cacheKey = `${place.lat.toFixed(3)},${place.lng.toFixed(3)}`;
    const cached = WEATHER_CACHE.get(cacheKey);
    if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) {
      return res.json({ ...cached.payload, cached: true });
    }

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&timezone=Asia%2FKolkata`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const resp = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!resp.ok) throw new Error(`Open-Meteo HTTP ${resp.status}`);
      const data = await resp.json();

      const cur = data.current || {};
      const [condition, icon] = WMO_MAP[cur.weather_code] || ['Fair', '🌤️'];
      const daily = data.daily || {};
      const forecast = (daily.time || []).map((date, idx) => {
        const [fCond, fIcon] = WMO_MAP[daily.weather_code?.[idx]] || ['Fair', '🌤️'];
        return {
          date,
          condition: fCond,
          icon: fIcon,
          maxC: Math.round(daily.temperature_2m_max?.[idx] ?? 0),
          minC: Math.round(daily.temperature_2m_min?.[idx] ?? 0),
          rainProb: daily.precipitation_probability_max?.[idx] ?? 0,
        };
      });

      const payload = {
        available: true,
        city: place.city,
        source: 'Open-Meteo Live Weather',
        fetchedAt: new Date().toISOString(),
        current: {
          tempC: Math.round(cur.temperature_2m ?? 0),
          feelsLikeC: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
          humidity: cur.relative_humidity_2m ?? null,
          windKmh: Math.round(cur.wind_speed_10m ?? 0),
          condition,
          icon,
          verdict: weatherVerdict(cur.temperature_2m ?? 24, cur.weather_code, forecast[0]?.rainProb),
        },
        forecast,
      };
      WEATHER_CACHE.set(cacheKey, { savedAt: Date.now(), payload });
      return res.json({ ...payload, cached: false });
    } catch (err) {
      return res.json({
        available: false,
        city: place.city,
        source: 'Open-Meteo Live Weather',
        reason: `Live weather temporarily unreachable (${err.name === 'AbortError' ? 'timeout' : err.message}). Typical best months: ${place.best_season}.`,
      });
    }
  });

  return router;
}

module.exports = createWeatherRouter;
