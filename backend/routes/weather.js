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
const BATCH_CACHE = { savedAt: 0, payload: null };
const ALERTS_CACHE = { savedAt: 0, payload: null };
const SINGLE_TTL_MS = 30 * 60 * 1000;
const BATCH_TTL_MS = 15 * 60 * 1000;

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function weatherVerdict(temp, code, rainProb) {
  if ([95, 96, 99, 65, 82].includes(code)) {
    return 'Severe rain/storms right now — delay outdoor mountain/coastal travel & stay indoors.';
  }
  if ([51, 53, 55, 61, 63, 80, 81].includes(code) || (rainProb != null && rainProb >= 60)) {
    return 'Rain likely — carry a compact umbrella or raincoat and enjoy misty scenery.';
  }
  if (temp <= 10) {
    return 'Crisp cold weather — pack warm layers, gloves, and enjoy cozy local tea & sunshine!';
  }
  if (temp >= 40) {
    return 'Extreme heatwave conditions — avoid midday sun (11 AM–4 PM) and stay hydrated.';
  }
  if (temp >= 34) {
    return 'Hot right now — explore outdoor landmarks early morning (before 10 AM) and after 4:30 PM.';
  }
  if (temp >= 18 && temp <= 29) {
    return 'Pleasant sightseeing weather right now — ideal for walking tours, forts, and sunset spots!';
  }
  return 'Comfortable travel conditions — check evening temperatures before heading out.';
}

function detectWeatherSeverity(tempC, code, windKmh) {
  if ([95, 96, 99].includes(code)) {
    return { level: 'High', label: 'Thunderstorm Alert', advise: 'Delay outdoor, trek, and sea-boat travel for 24–48 hours until storms clear.' };
  }
  if ([65, 82].includes(code)) {
    return { level: 'High', label: 'Heavy Rain / Flood Risk', advise: 'Avoid ghat roads, waterfalls, and low-lying routes for 24–72 hours.' };
  }
  if (code === 75) {
    return { level: 'High', label: 'Heavy Snowfall Advisory', advise: 'Check mountain pass closures before traveling; delay road journeys for 24–72 hours.' };
  }
  if (windKmh >= 55) {
    return { level: 'High', label: 'Severe Wind / Cyclone Watch', advise: 'Avoid coastal beaches, ferries, and exposed ridges until winds subside.' };
  }
  if (tempC >= 42) {
    return { level: 'Moderate', label: 'Extreme Heatwave Advisory', advise: 'Postpone strenuous midday sightseeing; restrict travel to early mornings/evenings.' };
  }
  return null;
}

async function fetchBatchWeather(db) {
  if (BATCH_CACHE.payload && Date.now() - BATCH_CACHE.savedAt < BATCH_TTL_MS) {
    return { ...BATCH_CACHE.payload, cached: true };
  }
  const places = db
    .prepare(`
      SELECT p.id, p.city, p.slug, p.lat, p.lng, p.best_season, r.name AS region_name
      FROM places p
      JOIN regions r ON r.id = p.region_id
      WHERE p.lat IS NOT NULL AND p.lng IS NOT NULL
      ORDER BY p.id ASC
    `)
    .all();

  if (!places.length) return { available: false, bySlug: {}, severeAlerts: [] };

  // Chunk into batches of 50 cities in parallel so 360+ destinations never exceed URL limits
  const CHUNK_SIZE = 50;
  const chunks = [];
  for (let i = 0; i < places.length; i += CHUNK_SIZE) {
    chunks.push(places.slice(i, i + CHUNK_SIZE));
  }

  const chunkResults = await Promise.all(
    chunks.map(async (chunk) => {
      const lats = chunk.map((p) => p.lat.toFixed(3)).join(',');
      const lngs = chunk.map((p) => p.lng.toFixed(3)).join(',');
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FKolkata`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      try {
        const resp = await fetch(url, { signal: controller.signal });
        clearTimeout(timer);
        if (!resp.ok) return { chunk, arr: [] };
        const raw = await resp.json();
        return { chunk, arr: Array.isArray(raw) ? raw : [raw] };
      } catch {
        clearTimeout(timer);
        return { chunk, arr: [] };
      }
    })
  );

  const bySlug = {};
  const severeAlerts = [];
  const fetchedAt = new Date().toISOString();

  for (const { chunk, arr } of chunkResults) {
    chunk.forEach((p, idx) => {
      const cur = arr[idx]?.current;
      if (!cur) return;
      const tempC = Math.round(cur.temperature_2m ?? 0);
      const windKmh = Math.round(cur.wind_speed_10m ?? 0);
      const code = cur.weather_code ?? 0;
      const [condition, icon] = WMO_MAP[code] || ['Fair', '🌤️'];
      const sev = detectWeatherSeverity(tempC, code, windKmh);

      bySlug[p.slug] = {
        tempC,
        humidity: cur.relative_humidity_2m ?? null,
        windKmh,
        code,
        condition,
        icon,
        severity: sev ? sev.level : 'Normal',
        advisory: sev ? sev.label : null,
      };

      if (sev) {
        severeAlerts.push({
          id: `wx-${p.slug}-${code}`,
          type: 'Severe Weather',
          severity: sev.level,
          city: p.city,
          slug: p.slug,
          regionName: p.region_name,
          title: `${sev.label} in ${p.city} (${p.region_name})`,
          detail: `Current reading: ${tempC}°C, ${condition}, wind ${windKmh} km/h.`,
          recommendation: sev.advise,
          cautionPeriod: '24–72 hours (re-check live forecast before departure)',
          source: 'Open-Meteo Live Weather',
          sourceUrl: 'https://open-meteo.com/',
          detectedAt: cur.time || fetchedAt,
        });
      }
    });
  }

  const payload = { available: Object.keys(bySlug).length > 0, source: 'Open-Meteo Live Weather', fetchedAt, count: Object.keys(bySlug).length, bySlug, severeAlerts };
  BATCH_CACHE.savedAt = Date.now();
  BATCH_CACHE.payload = payload;
  return { ...payload, cached: false };
}

function createWeatherRouter(db) {
  const router = express.Router();

  // Continuous live weather map for ALL 53+ India destinations in 1 batched request
  router.get('/weather-all', async (_req, res) => {
    try {
      const data = await fetchBatchWeather(db);
      return res.json(data);
    } catch (err) {
      return res.json({
        available: false,
        source: 'Open-Meteo Live Weather',
        reason: `Batch weather temporarily unreachable (${err.message}).`,
        bySlug: {},
        severeAlerts: [],
      });
    }
  });

  // Real-time natural calamity & severe weather travel advisories (USGS + Open-Meteo; ZERO fake disasters!)
  router.get('/alerts/india', async (_req, res) => {
    if (ALERTS_CACHE.payload && Date.now() - ALERTS_CACHE.savedAt < BATCH_TTL_MS) {
      return res.json({ ...ALERTS_CACHE.payload, cached: true });
    }

    const alerts = [];
    const checkedSources = [];
    const places = db.prepare(`
      SELECT p.city, p.slug, p.lat, p.lng, r.name AS region_name
      FROM places p JOIN regions r ON r.id = p.region_id
      WHERE p.lat IS NOT NULL AND p.lng IS NOT NULL
    `).all();

    // 1. Live severe weather alerts from Open-Meteo batch
    try {
      const wx = await fetchBatchWeather(db);
      checkedSources.push({ name: 'Open-Meteo Severe Weather', status: 'live', checked: wx.count });
      alerts.push(...(wx.severeAlerts || []));
    } catch {
      checkedSources.push({ name: 'Open-Meteo Severe Weather', status: 'unavailable' });
    }

    // 2. Live seismic alerts from USGS Earthquake API (last 7 days, M >= 4.0 in India region box)
    try {
      const start = new Date(Date.now() - 7 * 86400 * 1000).toISOString().slice(0, 10);
      const eqUrl = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${start}&minlatitude=6&maxlatitude=36&minlongitude=68&maxlongitude=97.5&minmagnitude=4.2&orderby=time&limit=10`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const resp = await fetch(eqUrl, { signal: controller.signal });
      clearTimeout(timer);
      if (!resp.ok) throw new Error(`USGS HTTP ${resp.status}`);
      const geo = await resp.json();
      checkedSources.push({ name: 'USGS Live Seismic Feed', status: 'live' });

      for (const f of geo.features || []) {
        const props = f.properties || {};
        const [lng, lat] = f.geometry?.coordinates || [];
        if (typeof lat !== 'number' || typeof lng !== 'number') continue;
        // Match only events clearly inside/affecting India (within 320 km of a tracked Indian destination)
        let nearest = null;
        let minD = Infinity;
        for (const p of places) {
          const d = haversineKm(lat, lng, p.lat, p.lng);
          if (d < minD) { minD = d; nearest = p; }
        }
        const placeStr = String(props.place || '');
        const mentionsIndia = /\bindia\b|\bassam\b|\bmanipur\b|\bnagaland\b|\bsikkim\b|\bladakh\b|\bkashmir\b|\bgujarat\b|\bandaman\b|\bnicobar\b|\buttarakhand\b|\bhimachal\b|\barunachal\b|\bmeghalaya\b/i.test(placeStr);
        if (!mentionsIndia && minD > 260) continue;

        const mag = Number(props.mag || 0);
        const severe = mag >= 5.2;
        alerts.push({
          id: `eq-${f.id}`,
          type: 'Seismic Activity',
          severity: severe ? 'Critical' : 'Moderate',
          city: nearest ? nearest.city : placeStr,
          slug: nearest ? nearest.slug : null,
          regionName: nearest ? nearest.region_name : 'India Region',
          title: `M ${mag.toFixed(1)} Earthquake — ${placeStr}`,
          detail: `Detected ${Math.round(minD)} km from ${nearest?.city || 'tracked destination'}.`,
          recommendation: severe
            ? 'Avoid non-essential travel to affected slopes, old structures & coastal zones until official NDMA/local safety clearance.'
            : 'Monitor local updates before heading to hilly/remote routes in the vicinity.',
          cautionPeriod: severe ? '3–7 days (await official NDMA clearance)' : '24–48 hours advisory window',
          source: 'USGS Live Seismic Feed',
          sourceUrl: props.url || 'https://earthquake.usgs.gov/',
          detectedAt: new Date(props.time || Date.now()).toISOString(),
        });
      }
    } catch {
      checkedSources.push({ name: 'USGS Live Seismic Feed', status: 'unavailable' });
    }

    const sevRank = { Critical: 0, High: 1, Moderate: 2 };
    alerts.sort((a, b) => (sevRank[a.severity] ?? 3) - (sevRank[b.severity] ?? 3));

    const payload = {
      status: alerts.length > 0 ? 'advisories_active' : 'all_clear',
      checkedAt: new Date().toISOString(),
      checkedSources,
      officialLinks: [
        { label: 'NDMA India Alerts', url: 'https://ndma.gov.in/' },
        { label: 'IMD Weather Warnings', url: 'https://mausam.imd.gov.in/' },
      ],
      alerts,
    };
    ALERTS_CACHE.savedAt = Date.now();
    ALERTS_CACHE.payload = payload;
    return res.json({ ...payload, cached: false });
  });

  // Detailed single-place current weather + 5-day forecast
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
    if (cached && Date.now() - cached.savedAt < SINGLE_TTL_MS) {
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
      const sev = detectWeatherSeverity(cur.temperature_2m ?? 24, cur.weather_code, cur.wind_speed_10m ?? 0);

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
          advisory: sev,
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
