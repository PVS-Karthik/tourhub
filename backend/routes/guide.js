const express = require('express');
const { cleanString } = require('../middleware/security');
const {
  MONTH_NAMES,
  MONTH_SHORT,
  TOURISM_STYLES,
  REGION_CULTURE,
  enrichPlaceGuide,
} = require('../data/encyclopedia');

function getPlaceSpotsMap(db) {
  const rows = db.prepare('SELECT id, place_id, name, entry_fee_inr, avg_duration_hrs, points_json FROM spots ORDER BY id ASC').all();
  const map = new Map();
  for (const s of rows) {
    if (!map.has(s.place_id)) map.set(s.place_id, []);
    let points = [];
    try { points = JSON.parse(s.points_json || '[]'); } catch { points = []; }
    map.get(s.place_id).push({
      id: s.id,
      name: s.name,
      entryFeeInr: s.entry_fee_inr,
      avgDurationHrs: s.avg_duration_hrs,
      points,
    });
  }
  return map;
}

function seasonLabelForMonth(m) {
  if ([12, 1, 2].includes(m)) return { name: 'Winter', vibe: 'Crisp & sunny across plains, desert forts & coasts; snow in the Himalayas.' };
  if ([3, 4].includes(m)) return { name: 'Spring', vibe: 'Wildflowers, Holi & early Himalayan trekking; great morning heritage walks.' };
  if ([5, 6].includes(m)) return { name: 'Summer', vibe: 'Peak season for Ladakh, Kashmir, Himachal, Sikkim, Darjeeling & hill stations.' };
  if ([7, 8, 9].includes(m)) return { name: 'Monsoon', vibe: 'Lush emerald waterfalls, Western Ghats mist, Kerala Onam & quiet valley escapes.' };
  return { name: 'Autumn / Post-Monsoon', vibe: 'Clear skies, festive glow, ideal visibility across mountains, deserts & backwaters.' };
}

function createGuideRouter(db) {
  const router = express.Router();

  // Best States & Destinations by Month (1-12) and optional Tourism Style
  router.get('/seasons/recommend', (req, res) => {
    const rawMonth = parseInt(req.query.month, 10);
    const month = Number.isFinite(rawMonth) && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : new Date().getMonth() + 1;
    const style = cleanString(req.query.style, 40) || 'All';

    const rows = db.prepare(`
      SELECT p.*, r.name AS region_name, r.slug AS region_slug, r.region_zone, r.type AS region_type
      FROM places p
      JOIN regions r ON r.id = p.region_id
      ORDER BY p.rating DESC, p.views_count DESC
    `).all();
    const spotsMap = getPlaceSpotsMap(db);

    const enriched = rows
      .map((p) => {
        const g = enrichPlaceGuide(p, p.region_name, p.region_zone, spotsMap.get(p.id) || []);
        const cal = g.seasonCalendar[month - 1];
        return {
          id: p.id,
          city: p.city,
          slug: p.slug,
          regionName: p.region_name,
          regionSlug: p.region_slug,
          regionZone: p.region_zone,
          category: p.category,
          img: p.img,
          rating: p.rating,
          recommendedDays: p.recommended_days,
          bestSeason: p.best_season,
          styles: g.styles,
          monthStatus: cal.status,
          monthLabel: cal.label,
          monthScore: cal.score,
          festival: cal.festival,
          insiderThoughts: g.insiderThoughts,
          foodHighlight: g.food[0],
        };
      })
      .filter((item) => style === 'All' || item.styles.includes(style));

    const idealPlaces = enriched
      .filter((x) => x.monthScore === 3)
      .sort((a, b) => (b.festival ? 1 : 0) - (a.festival ? 1 : 0) || b.rating - a.rating);
    const goodPlaces = enriched.filter((x) => x.monthScore === 2);
    const avoidPlaces = enriched.filter((x) => x.monthScore === 0);

    // Aggregate top recommended States/UTs for this month
    const byRegion = new Map();
    for (const p of idealPlaces) {
      if (!byRegion.has(p.regionSlug)) {
        byRegion.set(p.regionSlug, {
          name: p.regionName,
          slug: p.regionSlug,
          zone: p.regionZone,
          topCities: [],
          festival: p.festival || null,
          sampleThought: p.insiderThoughts,
        });
      }
      const entry = byRegion.get(p.regionSlug);
      if (entry.topCities.length < 3) entry.topCities.push(p.city);
      if (!entry.festival && p.festival) entry.festival = p.festival;
    }

    const seasonInfo = seasonLabelForMonth(month);
    return res.json({
      month,
      monthName: MONTH_NAMES[month - 1],
      monthShort: MONTH_SHORT[month - 1],
      season: seasonInfo,
      style,
      styles: TOURISM_STYLES,
      bestStates: Array.from(byRegion.values()).slice(0, 10),
      idealPlaces,
      goodPlaces: goodPlaces.slice(0, 8),
      avoidPlaces: avoidPlaces.slice(0, 6),
    });
  });

  // State-wise selective-days editorial itinerary builder
  router.get('/state-itinerary', (req, res) => {
    const regionSlug = cleanString(req.query.region, 80) || 'rajasthan';
    const rawDays = parseInt(req.query.days, 10);
    const days = Math.max(1, Math.min(7, Number.isFinite(rawDays) ? rawDays : 4));
    const style = cleanString(req.query.style, 40) || 'All';
    const rawMonth = parseInt(req.query.month, 10);
    const month = Number.isFinite(rawMonth) && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : new Date().getMonth() + 1;

    const region = db
      .prepare('SELECT * FROM regions WHERE slug = ? OR LOWER(name) = ?')
      .get(regionSlug.toLowerCase(), regionSlug.toLowerCase());
    if (!region) {
      return res.status(404).json({ error: 'State or Union Territory not found.' });
    }

    const places = db
      .prepare('SELECT * FROM places WHERE region_id = ? ORDER BY rating DESC, views_count DESC')
      .all(region.id);
    const spotsMap = getPlaceSpotsMap(db);
    const regInfo = REGION_CULTURE[region.name] || {
      food: ['Regional thali & local tea'],
      reach: { air: `Nearest airport in ${region.name}`, rail: 'Major rail junction', road: 'National highway network' },
      culture: `Rich heritage of ${region.name}.`,
      etiquette: 'Dress respectfully at religious sites and keep nature plastic-free.',
      festivals: {},
    };

    const enrichedPlaces = places.map((p) => ({
      ...p,
      guide: enrichPlaceGuide(p, region.name, region.region_zone, spotsMap.get(p.id) || []),
    }));

    // Prioritize places matching chosen tourism style
    enrichedPlaces.sort((a, b) => {
      const am = style === 'All' || a.guide.styles.includes(style) ? 0 : 1;
      const bm = style === 'All' || b.guide.styles.includes(style) ? 0 : 1;
      if (am !== bm) return am - bm;
      const msA = a.guide.seasonCalendar[month - 1].score;
      const msB = b.guide.seasonCalendar[month - 1].score;
      return msB - msA || b.rating - a.rating;
    });

    const paceNote =
      style === 'Adventure & Trekking' ? 'Early 6:30 AM starts for mountain light, trails & safe afternoon returns.'
        : style === 'Couples & Scenic' ? 'Unhurried mornings, boutique cafés, golden-hour viewpoints & relaxed dinners.'
          : style === 'Family Friendly' ? 'Moderate walking pace with shaded midday breaks & easy transport hops.'
            : style === 'Solo & Backpacker' ? 'Public transit friendly, hostel-hub base towns & authentic street-food lanes.'
              : style === 'Spiritual & Wellness' ? 'Begin with dawn prayers/aarti, quiet midday reflection, and calm evening ghats.'
                : 'Balanced sightseeing rhythm — hit major landmarks early and save old markets for sunset.';

    const dayPlans = [];
    for (let d = 1; d <= days; d++) {
      const anchor = enrichedPlaces.length ? enrichedPlaces[(d - 1) % enrichedPlaces.length] : null;
      const spots = anchor ? anchor.guide.spots : [];
      const morningSpot = spots[0] || { name: `${region.capital || region.name} Heritage Walk` };
      const afternoonSpot = spots[1] || spots[0] || { name: 'Regional Museum & Crafts Center' };
      const eveningSpot = spots[2] || { name: `${anchor?.city || region.name} Bazaar & Sunset Overlook` };
      const foodPick = regInfo.food[(d - 1) % regInfo.food.length];
      const monthEval = anchor ? anchor.guide.seasonCalendar[month - 1] : { label: 'Ideal', status: 'Best' };

      dayPlans.push({
        day: d,
        city: anchor?.city || region.capital || region.name,
        slug: anchor?.slug || null,
        category: anchor?.category || 'Heritage',
        monthStatus: monthEval.status,
        monthLabel: monthEval.label,
        title: d === 1
          ? `Arrival & First Taste of ${anchor?.city || region.name}`
          : d === days
            ? `Final Highlights, Local Crafts & Departure`
            : `Deep Dive: ${anchor?.city || region.name} (${anchor?.category || 'Explore'})`,
        morning: `Explore ${morningSpot.name} right after opening for crisp light and lighter crowds.`,
        afternoon: `Pause for ${foodPick}, then tour ${afternoonSpot.name} at an unhurried pace.`,
        evening: `Unwind at ${eveningSpot.name} around golden hour and sample regional street snacks.`,
        foodPick,
        tip: anchor ? anchor.guide.insiderThoughts : paceNote,
      });
    }

    const primaryMonthScore = enrichedPlaces[0]?.guide.seasonCalendar[month - 1] || { status: 'Best', label: 'Ideal' };
    const festivalNote = regInfo.festivals?.[month] || null;
    const verdict = primaryMonthScore.score >= 3
      ? `${MONTH_NAMES[month - 1]} is an IDEAL month to visit ${region.name}${festivalNote ? ` — bonus highlight: ${festivalNote}!` : '.'}`
      : primaryMonthScore.score === 2
        ? `${MONTH_NAMES[month - 1]} is a comfortable shoulder month for ${region.name} with lighter crowds and fair weather.`
        : `${MONTH_NAMES[month - 1]} is off-peak in ${region.name} (${primaryMonthScore.label}) — consider checking our Best by Month guide for peak alternatives, or pace outdoor stops strictly to early mornings.`;

    return res.json({
      region: {
        id: region.id,
        name: region.name,
        slug: region.slug,
        type: region.type,
        zone: region.region_zone,
        capital: region.capital,
        bestSeason: region.best_season,
        description: region.description,
      },
      days,
      style,
      month,
      monthName: MONTH_NAMES[month - 1],
      monthScore: primaryMonthScore,
      verdict,
      paceNote,
      festivalNote,
      howToReach: regInfo.reach,
      culture: regInfo.culture,
      etiquette: regInfo.etiquette,
      foodList: regInfo.food,
      dayPlans,
      featuredPlaces: enrichedPlaces.slice(0, 4).map((p) => ({
        id: p.id, city: p.city, slug: p.slug, category: p.category, img: p.img, rating: p.rating, bestSeason: p.best_season,
      })),
    });
  });

  return router;
}

module.exports = createGuideRouter;
