const path = require('node:path');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('../middleware/auth');
const { slugify } = require('../middleware/security');
const { REGION_META, CITY_META, EXTRA_REGIONS, inferCategory } = require('./seedMetadata');
const { loadAllAtlasRegions, lookupCityPhoto, isGenericReusedUrl } = require('../lib/atlas');

let dbInstance = null;

function createDatabase(dbPath) {
  const resolvedPath =
    dbPath ||
    process.env.SQLITE_DB_PATH ||
    (process.env.VERCEL ? '/tmp/tourhub.sqlite' : path.join(__dirname, '..', 'data', 'tourhub.sqlite'));

  if (resolvedPath !== ':memory:') {
    fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS regions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK (type IN ('State', 'Union Territory')),
      region_zone TEXT NOT NULL,
      capital TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      best_season TEXT NOT NULL DEFAULT 'Oct–Mar',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      region_id INTEGER NOT NULL,
      city TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT 'Nature',
      img TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      avg_daily_cost_inr INTEGER NOT NULL DEFAULT 3000,
      recommended_days INTEGER NOT NULL DEFAULT 2,
      best_season TEXT NOT NULL DEFAULT 'Oct–Mar',
      rating REAL NOT NULL DEFAULT 4.5,
      review_count INTEGER NOT NULL DEFAULT 0,
      views_count INTEGER NOT NULL DEFAULT 0,
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 0,
      lat REAL,
      lng REAL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE CASCADE,
      UNIQUE (region_id, city)
    );

    CREATE TABLE IF NOT EXISTS spots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      place_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      spot_type TEXT NOT NULL DEFAULT 'Highlight',
      entry_fee_inr INTEGER NOT NULL DEFAULT 0,
      avg_duration_hrs REAL NOT NULL DEFAULT 2.0,
      points_json TEXT NOT NULL DEFAULT '[]',
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'traveler' CHECK (role IN ('traveler', 'admin')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bookmarks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      place_id INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE,
      UNIQUE (user_id, place_id)
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      place_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      user_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS itineraries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      travelers INTEGER NOT NULL DEFAULT 2,
      budget_tier TEXT NOT NULL DEFAULT 'standard' CHECK (budget_tier IN ('budget', 'standard', 'comfort')),
      start_date TEXT,
      notes TEXT NOT NULL DEFAULT '',
      share_token TEXT UNIQUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS itinerary_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      itinerary_id INTEGER NOT NULL,
      place_id INTEGER NOT NULL,
      day_number INTEGER NOT NULL DEFAULT 1,
      days_allocated INTEGER NOT NULL DEFAULT 1,
      visited INTEGER NOT NULL DEFAULT 0,
      note TEXT NOT NULL DEFAULT '',
      FOREIGN KEY (itinerary_id) REFERENCES itineraries(id) ON DELETE CASCADE,
      FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE,
      UNIQUE (itinerary_id, place_id)
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT NOT NULL,
      place_id INTEGER,
      user_id INTEGER,
      search_query TEXT,
      result_count INTEGER,
      utm_source TEXT,
      utm_medium TEXT,
      utm_campaign TEXT,
      metadata_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id INTEGER,
      actor_email TEXT,
      actor_role TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      details_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_places_region ON places(region_id);
    CREATE INDEX IF NOT EXISTS idx_places_category ON places(category);
    CREATE INDEX IF NOT EXISTS idx_places_slug ON places(slug);
    CREATE INDEX IF NOT EXISTS idx_spots_place ON spots(place_id);
    CREATE INDEX IF NOT EXISTS idx_reviews_place ON reviews(place_id);
    CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON bookmarks(user_id);
    CREATE INDEX IF NOT EXISTS idx_itineraries_user ON itineraries(user_id);
    CREATE INDEX IF NOT EXISTS idx_itinerary_items_itinerary ON itinerary_items(itinerary_id);
    CREATE INDEX IF NOT EXISTS idx_analytics_type_date ON analytics_events(event_type, created_at);
    CREATE INDEX IF NOT EXISTS idx_audit_date ON audit_logs(created_at);
  `);

  // Safe migration for existing SQLite files created before v2.1 / v5.0
  try {
    const cols = db.prepare('PRAGMA table_info(itineraries)').all();
    if (!cols.some((c) => c.name === 'share_token')) {
      db.exec('ALTER TABLE itineraries ADD COLUMN share_token TEXT');
    }
    db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_itineraries_share_token ON itineraries(share_token)');
  } catch {
    // ignore if table freshly created with column
  }
  try {
    const sCols = db.prepare('PRAGMA table_info(spots)').all();
    if (!sCols.some((c) => c.name === 'spot_type')) {
      db.exec("ALTER TABLE spots ADD COLUMN spot_type TEXT NOT NULL DEFAULT 'Highlight'");
    }
  } catch {
    // ignore if already present
  }

  seedIfEmpty(db);
  syncAtlasExpansion(db);
  return db;
}

function loadOriginalStatesData() {
  const seedJsonPath = path.join(__dirname, 'seedData.json');
  if (fs.existsSync(seedJsonPath)) {
    return JSON.parse(fs.readFileSync(seedJsonPath, 'utf8'));
  }
  return [];
}

function mergeSeedEntries(origEntries) {
  const byName = new Map();

  for (const entry of origEntries) {
    if (entry.name === 'Dadra & Nagar Haveli' || entry.name === 'Daman & Diu') {
      const mergedName = 'Dadra & Nagar Haveli and Daman & Diu';
      if (!byName.has(mergedName)) {
        byName.set(mergedName, { name: mergedName, places: [] });
      }
      byName.get(mergedName).places.push(...(entry.places || []));
    } else {
      byName.set(entry.name, { name: entry.name, places: [...(entry.places || [])] });
    }
  }

  for (const extra of EXTRA_REGIONS) {
    if (!byName.has(extra.name)) {
      byName.set(extra.name, extra);
    }
  }

  return Array.from(byName.values()).sort((a, b) => a.name.localeCompare(b.name));
}

function estimateSpotFee(spotName) {
  const lower = spotName.toLowerCase();
  if (/beach|lake|valley|pass|market|promenade|street/.test(lower)) return 0;
  if (/unesco|taj|fort|palace|museum|park|safari|zoo/.test(lower)) return 150;
  if (/temple|monastery|church/.test(lower)) return 0;
  return 50;
}

function seedIfEmpty(db) {
  const countRow = db.prepare('SELECT COUNT(*) AS count FROM regions').get();
  if (countRow && countRow.count > 0) return;

  const entries = mergeSeedEntries(loadOriginalStatesData());

  const insertRegion = db.prepare(`
    INSERT INTO regions (name, slug, type, region_zone, capital, description, best_season)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const insertPlace = db.prepare(`
    INSERT INTO places (
      region_id, city, slug, category, img, summary, avg_daily_cost_inr,
      recommended_days, best_season, rating, review_count, views_count,
      seo_title, seo_description, is_featured, lat, lng
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertSpot = db.prepare(`
    INSERT INTO spots (place_id, name, entry_fee_inr, avg_duration_hrs, points_json)
    VALUES (?, ?, ?, ?, ?)
  `);

  const featuredCities = new Set([
    'Visakhapatnam', 'Jaipur', 'Udaipur', 'Hampi', 'Alleppey', 'Srinagar', 'Leh',
    'New Delhi', 'Varanasi', 'Manali', 'Kaziranga', 'Amritsar', 'Hyderabad', 'Mumbai',
  ]);

  const placeIdByCity = new Map();
  let slugCounter = 0;

  db.exec('BEGIN');
  try {
    for (const entry of entries) {
      const meta = REGION_META[entry.name] || {
        type: 'State',
        zone: 'Central',
        capital: '',
        bestSeason: 'Oct–Mar',
        description: `Explore top destinations across ${entry.name}.`,
      };
      const rSlug = slugify(entry.name);
      const rResult = insertRegion.run(
        entry.name,
        rSlug,
        meta.type,
        meta.zone,
        meta.capital,
        meta.description,
        meta.bestSeason
      );
      const regionId = Number(rResult.lastInsertRowid);

      for (const p of entry.places || []) {
        const cm = CITY_META[p.city] || {};
        const category = cm.category || inferCategory(p.city, p.spots);
        const cost = cm.cost || (2400 + ((p.city.length * 170) % 2200));
        const days = cm.days || Math.min(4, Math.max(2, (p.spots?.length || 1)));
        const bestSeason = cm.bestSeason || meta.bestSeason;
        const baseRating = cm.rating || Number((4.3 + ((p.city.charCodeAt(0) % 6) * 0.1)).toFixed(1));
        const views = 140 + ((p.city.charCodeAt(0) * 19 + (p.spots?.length || 1) * 85) % 950);
        const baseSlug = slugify(p.city) || `destination-${++slugCounter}`;
        const spotNames = (p.spots || []).map((s) => s.name).join(', ');
        const summary = `${p.city} in ${entry.name} is a top ${category.toLowerCase()} destination best visited during ${bestSeason}. Key highlights include ${spotNames || 'local cultural landmarks'}.`;
        const seoTitle = `${p.city} Travel Guide (${entry.name}) — Top Spots & Trip Budget | TourHub`;
        const seoDescription = `Plan your ${days}-day trip to ${p.city}, ${entry.name}. Average daily budget ₹${cost.toLocaleString('en-IN')}, best season ${bestSeason}, and must-visit spots: ${spotNames}.`;

        const pResult = insertPlace.run(
          regionId,
          p.city,
          baseSlug,
          category,
          p.img || '',
          summary,
          cost,
          days,
          bestSeason,
          baseRating,
          0,
          views,
          seoTitle,
          seoDescription,
          featuredCities.has(p.city) ? 1 : 0,
          cm.lat ?? null,
          cm.lng ?? null
        );
        const placeId = Number(pResult.lastInsertRowid);
        placeIdByCity.set(p.city, placeId);

        for (const s of p.spots || []) {
          insertSpot.run(
            placeId,
            s.name,
            estimateSpotFee(s.name),
            2.0,
            JSON.stringify(s.points || [])
          );
        }
      }
    }

    // Seed demo accounts (clearly displayed on Login page for zero-friction review)
    const insertUser = db.prepare(`
      INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)
    `);
    const demoTravelerId = Number(
      insertUser.run('Demo Traveler', 'demo@tourhub.in', hashPassword('Travel@2027'), 'traveler').lastInsertRowid
    );
    const demoAdminId = Number(
      insertUser.run('TourHub Admin', 'admin@tourhub.in', hashPassword('Admin@2027'), 'admin').lastInsertRowid
    );

    // Seed realistic traveler reviews & recalculate ratings
    const sampleReviews = [
      ['Visakhapatnam', 5, 'Clean promenade at RK Beach and incredible sunrise views from Kailasagiri ropeway.'],
      ['Jaipur', 5, 'Plan Amer Fort early morning before the heat; sunset at Nahargarh is unforgettable.'],
      ['Hampi', 5, 'Rent a bicycle to explore the ruins properly — 3 days feels just right for history lovers.'],
      ['Alleppey', 5, 'Overnight houseboat was peaceful and food was amazing. Book directly in off-peak weekdays.'],
      ['Udaipur', 5, 'Lake Pichola boat ride at golden hour is pure magic. Great cafés near the old ghats.'],
      ['Srinagar', 5, 'Mughal gardens and Dal Lake shikara ride exceeded every expectation.'],
      ['Leh', 5, 'Spend the first 24 hours acclimatizing before driving up to Khardung La or Pangong.'],
      ['Amritsar', 5, 'Golden Temple at night is deeply moving and the langar hospitality is unmatched.'],
      ['Varanasi', 4, 'Evening Ganga Aarti is extraordinary; wear comfortable shoes for exploring the old lanes.'],
      ['Hyderabad', 5, 'Golconda Fort views plus Old City Charminar walk make for an awesome weekend itinerary.'],
    ];
    const insertReview = db.prepare(`
      INSERT INTO reviews (place_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)
    `);
    const recalcPlace = db.prepare(`
      UPDATE places
      SET review_count = (SELECT COUNT(*) FROM reviews WHERE place_id = ?),
          rating = COALESCE((SELECT ROUND(AVG(rating), 1) FROM reviews WHERE place_id = ?), rating)
      WHERE id = ?
    `);

    for (const [city, rating, comment] of sampleReviews) {
      const pid = placeIdByCity.get(city);
      if (pid) {
        insertReview.run(pid, demoTravelerId, 'Demo Traveler', rating, comment);
        recalcPlace.run(pid, pid, pid);
      }
    }

    // Seed starter bookmarks for demo traveler
    const insertBookmark = db.prepare('INSERT OR IGNORE INTO bookmarks (user_id, place_id) VALUES (?, ?)');
    for (const city of ['Hampi', 'Udaipur', 'Alleppey', 'Leh']) {
      const pid = placeIdByCity.get(city);
      if (pid) insertBookmark.run(demoTravelerId, pid);
    }

    // Seed starter trip itinerary for demo traveler
    const insertItinerary = db.prepare(`
      INSERT INTO itineraries (user_id, title, travelers, budget_tier, start_date, notes)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const tripId = Number(
      insertItinerary.run(
        demoTravelerId,
        'Royal Rajasthan & Taj Express',
        2,
        'standard',
        '2027-02-12',
        'Book morning trains between Jaipur and Agra; reserve heritage stays 3 weeks ahead.'
      ).lastInsertRowid
    );
    const insertItem = db.prepare(`
      INSERT INTO itinerary_items (itinerary_id, place_id, day_number, days_allocated, visited, note)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const tripStops = [
      ['New Delhi', 1, 2, 'Start with Qutub Minar & Humayun Tomb'],
      ['Agra', 3, 1, 'Sunrise slot for Taj Mahal'],
      ['Jaipur', 4, 3, 'Amer Fort, Hawa Mahal & bazaar evening'],
      ['Udaipur', 7, 2, 'Lake Pichola sunset cruise'],
    ];
    for (const [city, day, days, note] of tripStops) {
      const pid = placeIdByCity.get(city);
      if (pid) insertItem.run(tripId, pid, day, days, 0, note);
    }

    // Seed realistic 30-day synthetic analytics & UTM attribution events (for dashboard showcase)
    const insertEvent = db.prepare(`
      INSERT INTO analytics_events (
        event_type, place_id, user_id, search_query, result_count,
        utm_source, utm_medium, utm_campaign, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now', ?))
    `);

    const campaigns = [
      ['google', 'cpc', 'winter_india_2027'],
      ['instagram', 'social', 'weekend_getaways'],
      ['linkedin', 'organic', 'travel_tech_launch'],
      ['direct', 'none', 'organic'],
    ];
    const popularCities = ['Jaipur', 'Udaipur', 'Hampi', 'Visakhapatnam', 'Alleppey', 'Leh', 'Srinagar', 'Manali', 'Hyderabad', 'Varanasi'];
    const gapQueries = ['spiti valley', 'gokarna', 'kodaikanal', 'majuli island', 'araku valley'];

    for (let dayOffset = 29; dayOffset >= 0; dayOffset -= 1) {
      const modifier = `-${dayOffset} days`;
      const viewsToday = 4 + ((dayOffset * 3) % 6);
      for (let v = 0; v < viewsToday; v += 1) {
        const city = popularCities[(dayOffset + v) % popularCities.length];
        const [src, med, camp] = campaigns[(dayOffset + v) % campaigns.length];
        insertEvent.run('place_view', placeIdByCity.get(city) || null, null, null, null, src, med, camp, modifier);
      }
      if (dayOffset % 2 === 0) {
        const [src, med, camp] = campaigns[dayOffset % campaigns.length];
        insertEvent.run('page_view', null, null, null, null, src, med, camp, modifier);
        insertEvent.run('search', null, null, popularCities[dayOffset % popularCities.length].toLowerCase(), 1, src, med, camp, modifier);
      }
      if (dayOffset % 4 === 0) {
        const gap = gapQueries[dayOffset % gapQueries.length];
        insertEvent.run('zero_result_search', null, null, gap, 0, 'google', 'organic', 'seo_longtail', modifier);
      }
      if (dayOffset % 5 === 0) {
        insertEvent.run('bookmark_toggle', placeIdByCity.get(popularCities[dayOffset % popularCities.length]) || null, demoTravelerId, null, null, 'direct', 'none', 'organic', modifier);
      }
      if (dayOffset % 7 === 0) {
        insertEvent.run('itinerary_add', placeIdByCity.get('Jaipur') || null, demoTravelerId, null, null, 'instagram', 'social', 'weekend_getaways', modifier);
      }
    }

    // Seed initial audit log entry
    db.prepare(`
      INSERT INTO audit_logs (actor_id, actor_email, actor_role, action, entity_type, entity_id, details_json)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      demoAdminId,
      'admin@tourhub.in',
      'admin',
      'SYSTEM_SEED',
      'database',
      'v2.0',
      JSON.stringify({ regions: entries.length, seededPlaces: placeIdByCity.size })
    );

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function syncAtlasExpansion(db) {
  const atlasRegions = loadAllAtlasRegions();
  if (!atlasRegions.length) return;

  // Fast skip if already expanded & deduplicated (exact 360 cities, zero generic reused photos)
  const stats = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM places) AS pCount,
      (SELECT COUNT(*) FROM spots WHERE spot_type = 'Face of the City') AS faceCount,
      (SELECT COUNT(*) FROM places WHERE img LIKE '%pexels-photo-3581368%') AS genericCount
  `).get();
  if (stats && stats.pCount === 360 && stats.faceCount >= 350 && stats.genericCount <= 1) return;

  const findRegion = db.prepare('SELECT id FROM regions WHERE name = ?');
  const findPlace = db.prepare('SELECT id, img, summary, views_count FROM places WHERE region_id = ? AND LOWER(city) = LOWER(?)');
  const findSlug = db.prepare('SELECT id FROM places WHERE slug = ?');
  // Map legacy stub names -> canonical atlas city names so zero alias duplicates remain (exact 10 per region = 360!)
  const LEGACY_ALIASES = {
    'Andaman & Nicobar::Sri Vijaya Puram / Port Blair': 'Port Blair',
    'Arunachal Pradesh::Ziro': 'Ziro Valley',
    'Dadra & Nagar Haveli and Daman & Diu::Diu Town': 'Diu',
    'Delhi::New Delhi / India Gate': 'New Delhi',
    'Goa::Baga': 'Baga Beach',
    'Karnataka::Bengaluru': 'Bangalore',
    'Kerala::Alappuzha': 'Alleppey',
  };
  const DROP_STUB_DUPLICATES = [
    ['Chandigarh', 'Chandigarh'],
    ['Puducherry', 'Puducherry'],
  ];
  const insertPlace = db.prepare(`
    INSERT INTO places (
      region_id, city, slug, category, img, summary, avg_daily_cost_inr,
      recommended_days, best_season, rating, review_count, views_count,
      seo_title, seo_description, is_featured, lat, lng
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, 0, ?, ?)
  `);
  const updatePlaceMeta = db.prepare(`
    UPDATE places
    SET summary = ?,
        category = ?,
        best_season = ?,
        recommended_days = ?,
        img = ?,
        lat = COALESCE(lat, ?),
        lng = COALESCE(lng, ?)
    WHERE id = ?
  `);
  const countSpots = db.prepare('SELECT COUNT(*) AS c FROM spots WHERE place_id = ?');
  const deleteSpots = db.prepare('DELETE FROM spots WHERE place_id = ?');
  const insertSpot = db.prepare(`
    INSERT INTO spots (place_id, name, spot_type, entry_fee_inr, avg_duration_hrs, points_json)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN');
  try {
    for (const reg of atlasRegions) {
      const rRow = findRegion.get(reg.name);
      if (!rRow) continue;
      const regionId = rRow.id;

      for (const c of reg.cities || []) {
        const aliasTarget = LEGACY_ALIASES[`${reg.name}::${c.city}`];
        const existing = findPlace.get(regionId, c.city) || (aliasTarget ? findPlace.get(regionId, aliasTarget) : null);
        const category = c.category || 'Heritage';
        const bestSeason = c.bestSeason || 'Oct–Mar';
        const recDays = Number(c.recommendedDays) || 2;
        const summary = c.overview || `${c.city} in ${reg.name} — explore iconic landmarks, famous temples, local bazaars & shopping.`;
        let placeId;

        if (existing) {
          placeId = existing.id;
          // Keep curated unique city photo if already set; replace generic reused landmark photo with real city photo!
          const nextImg = isGenericReusedUrl(existing.img) ? lookupCityPhoto(reg.name, c.city, category) : existing.img;
          updatePlaceMeta.run(summary, category, bestSeason, recDays, nextImg, c.lat ?? null, c.lng ?? null, placeId);
        } else {
          let slug = slugify(c.city);
          if (!slug || findSlug.get(slug)) {
            slug = slugify(`${c.city}-${reg.name}`);
          }
          if (findSlug.get(slug)) continue;
          const img = lookupCityPhoto(reg.name, c.city, category);
          const rating = Number((4.4 + ((c.city.charCodeAt(0) % 5) * 0.1)).toFixed(1));
          const views = 110 + ((c.city.charCodeAt(0) * 13 + (c.spots?.length || 8) * 19) % 450);
          const cost = 2400 + ((c.city.length * 140) % 1800);
          const seoTitle = `${c.city} Travel Guide (${reg.name}) — Landmarks, Temples, Malls & Best Time | TourHub`;
          const seoDesc = summary.slice(0, 155);
          const res = insertPlace.run(
            regionId, c.city, slug, category, img, summary, cost, recDays, bestSeason,
            rating, views, seoTitle, seoDesc, c.lat ?? null, c.lng ?? null
          );
          placeId = Number(res.lastInsertRowid);
        }

        const sc = countSpots.get(placeId).c;
        const atlasSpots = c.spots || [];
        if (atlasSpots.length >= 7 && sc < 7) {
          deleteSpots.run(placeId);
          for (const s of atlasSpots) {
            insertSpot.run(
              placeId,
              s.name,
              s.type || 'Highlight',
              Number(s.entryFeeInr) || 0,
              Number(s.avgDurationHrs) || 2.0,
              JSON.stringify(s.points || [])
            );
          }
        }
      }
    }
    // Clean up exact stub duplicates where a region now has 10 richer towns/sectors
    for (const [rName, stubCity] of DROP_STUB_DUPLICATES) {
      const rRow = findRegion.get(rName);
      if (!rRow) continue;
      const stub = findPlace.get(rRow.id, stubCity);
      if (stub && countSpots.get(stub.id).c < 7) {
        db.prepare('DELETE FROM places WHERE id = ?').run(stub.id);
      }
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function getDb() {
  if (!dbInstance) {
    dbInstance = createDatabase();
  }
  return dbInstance;
}

function logAudit(db, { actor, action, entityType, entityId = null, details = {} }) {
  db.prepare(`
    INSERT INTO audit_logs (actor_id, actor_email, actor_role, action, entity_type, entity_id, details_json)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    actor?.id ?? null,
    actor?.email ?? 'anonymous',
    actor?.role ?? 'guest',
    action,
    entityType,
    entityId !== null && entityId !== undefined ? String(entityId) : null,
    JSON.stringify(details)
  );
}

function calculateItineraryBudget(items, travelers = 2, budgetTier = 'standard') {
  const tierMultiplier = budgetTier === 'budget' ? 0.72 : budgetTier === 'comfort' ? 1.45 : 1.0;
  let stay = 0;
  let food = 0;
  let transport = 0;
  let attractions = 0;
  let totalDays = 0;

  const normalizedTravelers = Math.max(1, Math.min(20, Number(travelers) || 1));

  for (const item of items) {
    const days = Math.max(1, Number(item.days_allocated) || 1);
    const baseDaily = Number(item.avg_daily_cost_inr) || 3000;
    const adjustedDaily = baseDaily * tierMultiplier;
    totalDays += days;

    // Room cost scales per 2 travelers sharing; food/transport per traveler
    const rooms = Math.ceil(normalizedTravelers / 2);
    stay += Math.round(adjustedDaily * 0.45 * days * rooms);
    food += Math.round(adjustedDaily * 0.30 * days * normalizedTravelers);
    transport += Math.round(adjustedDaily * 0.25 * days * normalizedTravelers);
    attractions += Math.round((Number(item.total_entry_fees) || 150) * normalizedTravelers);
  }

  const subtotal = stay + food + transport + attractions;
  const contingency = Math.round(subtotal * 0.10);
  const total = subtotal + contingency;

  return {
    travelers: normalizedTravelers,
    budgetTier,
    tierMultiplier,
    totalDays,
    breakdown: { stay, food, transport, attractions, contingency },
    total,
    perPerson: Math.round(total / normalizedTravelers),
  };
}

module.exports = {
  createDatabase,
  getDb,
  logAudit,
  calculateItineraryBudget,
};
