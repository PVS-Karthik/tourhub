const express = require('express');
const { optionalAuth, requireAuth } = require('../middleware/auth');
const { cleanString } = require('../middleware/security');
const { logAudit } = require('../db/database');
const { enrichPlaceGuide, TOURISM_STYLES } = require('../lib/encyclopedia');

function rowToPlace(row) {
  return {
    id: row.id,
    regionId: row.region_id,
    regionName: row.region_name,
    regionSlug: row.region_slug,
    regionType: row.region_type,
    regionZone: row.region_zone,
    city: row.city,
    slug: row.slug,
    category: row.category,
    img: row.img,
    summary: row.summary,
    avgDailyCostInr: row.avg_daily_cost_inr,
    recommendedDays: row.recommended_days,
    bestSeason: row.best_season,
    rating: row.rating,
    reviewCount: row.review_count,
    viewsCount: row.views_count,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    isFeatured: Boolean(row.is_featured),
    lat: row.lat,
    lng: row.lng,
    spotCount: row.spot_count ?? 0,
    isBookmarked: Boolean(row.is_bookmarked),
  };
}

function createCatalogRouter(db) {
  const router = express.Router();

  // Summary counts & filter facets
  router.get('/facets', (_req, res) => {
    const totals = db
      .prepare(`
        SELECT
          (SELECT COUNT(*) FROM regions) AS regions,
          (SELECT COUNT(*) FROM regions WHERE type = 'State') AS states,
          (SELECT COUNT(*) FROM regions WHERE type = 'Union Territory') AS unionTerritories,
          (SELECT COUNT(*) FROM places) AS places,
          (SELECT COUNT(*) FROM spots) AS spots,
          (SELECT ROUND(AVG(avg_daily_cost_inr)) FROM places) AS avgDailyCostInr
      `)
      .get();

    const categories = db
      .prepare('SELECT category, COUNT(*) AS count FROM places GROUP BY category ORDER BY count DESC, category ASC')
      .all()
      .map((r) => ({ ...r }));

    const zones = db
      .prepare(`
        SELECT r.region_zone AS zone, COUNT(p.id) AS count
        FROM regions r
        LEFT JOIN places p ON p.region_id = r.id
        GROUP BY r.region_zone
        ORDER BY count DESC, zone ASC
      `)
      .all()
      .map((r) => ({ ...r }));

    return res.json({ totals: { ...totals }, categories, zones });
  });

  // All 36 regions (28 States + 8 UTs) with counts
  router.get('/regions', (req, res) => {
    const type = cleanString(req.query.type, 30);
    const zone = cleanString(req.query.zone, 30);
    const q = cleanString(req.query.q, 80);

    const conditions = [];
    const params = [];
    if (type) {
      conditions.push('r.type = ?');
      params.push(type);
    }
    if (zone) {
      conditions.push('r.region_zone = ?');
      params.push(zone);
    }
    if (q) {
      conditions.push('LOWER(r.name) LIKE ?');
      params.push(`%${q.toLowerCase()}%`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = db
      .prepare(`
        SELECT
          r.id, r.name, r.slug, r.type, r.region_zone AS zone, r.capital,
          r.description, r.best_season AS bestSeason,
          COUNT(DISTINCT p.id) AS placeCount,
          COUNT(DISTINCT s.id) AS spotCount
        FROM regions r
        LEFT JOIN places p ON p.region_id = r.id
        LEFT JOIN spots s ON s.place_id = p.id
        ${where}
        GROUP BY r.id
        ORDER BY r.name ASC
      `)
      .all(...params)
      .map((r) => ({ ...r }));

    return res.json({ regions: rows });
  });

  // Lightweight Geo coordinates for interactive India map
  router.get('/map/places', (_req, res) => {
    const rows = db
      .prepare(`
        SELECT p.id, p.city, p.slug, p.category, p.avg_daily_cost_inr AS avgDailyCostInr,
               p.rating, p.recommended_days AS recommendedDays, p.best_season AS bestSeason,
               p.lat, p.lng, r.name AS regionName, r.region_zone AS regionZone
        FROM places p
        JOIN regions r ON r.id = p.region_id
        WHERE p.lat IS NOT NULL AND p.lng IS NOT NULL
        ORDER BY p.views_count DESC
      `)
      .all()
      .map((r) => ({ ...r }));
    return res.json({ places: rows });
  });

  // Paginated, filterable, searchable destinations
  router.get('/places', optionalAuth, (req, res) => {
    const q = cleanString(req.query.q, 100);
    const region = cleanString(req.query.region, 80);
    const type = cleanString(req.query.type, 30);
    const zone = cleanString(req.query.zone, 30);
    const category = cleanString(req.query.category, 40);
    const season = cleanString(req.query.season, 30);
    const featured = req.query.featured === '1' || req.query.featured === 'true';
    const maxBudget = Number(req.query.maxBudget);
    const minRating = Number(req.query.minRating);
    const sort = cleanString(req.query.sort, 25) || 'popular';
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(400, Math.max(1, parseInt(req.query.limit, 10) || 12));
    const offset = (page - 1) * limit;

    const conditions = [];
    const params = [];

    if (q) {
      const like = `%${q.toLowerCase()}%`;
      conditions.push(`(
        LOWER(p.city) LIKE ? OR
        LOWER(r.name) LIKE ? OR
        LOWER(p.category) LIKE ? OR
        LOWER(p.summary) LIKE ? OR
        EXISTS (SELECT 1 FROM spots sp WHERE sp.place_id = p.id AND LOWER(sp.name) LIKE ?)
      )`);
      params.push(like, like, like, like, like);
    }
    if (region) {
      conditions.push('(r.slug = ? OR LOWER(r.name) = ? OR CAST(r.id AS TEXT) = ?)');
      params.push(region.toLowerCase(), region.toLowerCase(), region);
    }
    if (type) {
      conditions.push('r.type = ?');
      params.push(type);
    }
    if (zone) {
      conditions.push('r.region_zone = ?');
      params.push(zone);
    }
    if (category && category !== 'All') {
      conditions.push('p.category = ?');
      params.push(category);
    }
    if (season) {
      conditions.push('LOWER(p.best_season) LIKE ?');
      params.push(`%${season.toLowerCase()}%`);
    }
    if (featured) {
      conditions.push('p.is_featured = 1');
    }
    if (Number.isFinite(maxBudget) && maxBudget > 0) {
      conditions.push('p.avg_daily_cost_inr <= ?');
      params.push(maxBudget);
    }
    if (Number.isFinite(minRating) && minRating > 0) {
      conditions.push('p.rating >= ?');
      params.push(minRating);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const orderMap = {
      popular: 'p.views_count DESC, p.rating DESC',
      rating: 'p.rating DESC, p.review_count DESC, p.views_count DESC',
      budget_asc: 'p.avg_daily_cost_inr ASC, p.rating DESC',
      budget_desc: 'p.avg_daily_cost_inr DESC, p.rating DESC',
      name: 'p.city ASC',
    };
    const orderBy = orderMap[sort] || orderMap.popular;

    const totalRow = db
      .prepare(`
        SELECT COUNT(*) AS total
        FROM places p
        JOIN regions r ON r.id = p.region_id
        ${where}
      `)
      .get(...params);

    const total = Number(totalRow?.total || 0);
    const userId = req.user?.id || -1;

    const rows = db
      .prepare(`
        SELECT
          p.*,
          r.name AS region_name,
          r.slug AS region_slug,
          r.type AS region_type,
          r.region_zone AS region_zone,
          (SELECT COUNT(*) FROM spots s WHERE s.place_id = p.id) AS spot_count,
          CASE WHEN b.id IS NOT NULL THEN 1 ELSE 0 END AS is_bookmarked
        FROM places p
        JOIN regions r ON r.id = p.region_id
        LEFT JOIN bookmarks b ON b.place_id = p.id AND b.user_id = ?
        ${where}
        ORDER BY ${orderBy}
        LIMIT ? OFFSET ?
      `)
      .all(userId, ...params, limit, offset);

    // Track searches & zero-result content gaps
    if (q && page === 1 && req.query.track !== '0') {
      const utmSource = cleanString(req.query.utm_source, 60) || 'direct';
      const utmMedium = cleanString(req.query.utm_medium, 60) || 'none';
      const utmCampaign = cleanString(req.query.utm_campaign, 80) || 'organic';
      db.prepare(`
        INSERT INTO analytics_events (
          event_type, user_id, search_query, result_count, utm_source, utm_medium, utm_campaign
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        total === 0 ? 'zero_result_search' : 'search',
        req.user?.id ?? null,
        q.toLowerCase(),
        total,
        utmSource,
        utmMedium,
        utmCampaign
      );
    }

    return res.json({
      items: rows.map((row) => {
        const g = enrichPlaceGuide(row, row.region_name, row.region_zone, []);
        return {
          ...rowToPlace(row),
          idealMonths: g.idealMonths,
          styles: g.styles,
          foodHighlight: g.food[0],
        };
      }),
      styles: TOURISM_STYLES,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  });

  // Shareable slug-based place detail (survives refresh & direct SEO link)
  router.get('/places/:slugOrId', optionalAuth, (req, res) => {
    const param = cleanString(req.params.slugOrId, 120);
    const userId = req.user?.id || -1;

    const row = db
      .prepare(`
        SELECT
          p.*,
          r.name AS region_name,
          r.slug AS region_slug,
          r.type AS region_type,
          r.region_zone AS region_zone,
          r.capital AS region_capital,
          r.description AS region_description,
          (SELECT COUNT(*) FROM spots s WHERE s.place_id = p.id) AS spot_count,
          CASE WHEN b.id IS NOT NULL THEN 1 ELSE 0 END AS is_bookmarked
        FROM places p
        JOIN regions r ON r.id = p.region_id
        LEFT JOIN bookmarks b ON b.place_id = p.id AND b.user_id = ?
        WHERE p.slug = ? OR CAST(p.id AS TEXT) = ?
      `)
      .get(userId, param.toLowerCase(), param);

    if (!row) {
      return res.status(404).json({ error: 'Destination not found.' });
    }

    if (req.query.track !== '0') {
      db.prepare('UPDATE places SET views_count = views_count + 1 WHERE id = ?').run(row.id);
      row.views_count += 1;
      db.prepare(`
        INSERT INTO analytics_events (
          event_type, place_id, user_id, utm_source, utm_medium, utm_campaign
        ) VALUES ('place_view', ?, ?, ?, ?, ?)
      `).run(
        row.id,
        req.user?.id ?? null,
        cleanString(req.query.utm_source, 60) || 'direct',
        cleanString(req.query.utm_medium, 60) || 'none',
        cleanString(req.query.utm_campaign, 80) || 'organic'
      );
    }

    const spots = db
      .prepare('SELECT id, name, spot_type, entry_fee_inr, avg_duration_hrs, points_json FROM spots WHERE place_id = ? ORDER BY id ASC')
      .all(row.id)
      .map((s) => {
        let points = [];
        try {
          points = JSON.parse(s.points_json || '[]');
        } catch {
          points = [];
        }
        return {
          id: s.id,
          name: s.name,
          type: s.spot_type || 'Highlight',
          entryFeeInr: s.entry_fee_inr,
          avgDurationHrs: s.avg_duration_hrs,
          points,
        };
      });

    const reviews = db
      .prepare(`
        SELECT id, user_id AS userId, user_name AS userName, rating, comment, created_at AS createdAt
        FROM reviews
        WHERE place_id = ?
        ORDER BY created_at DESC, id DESC
      `)
      .all(row.id)
      .map((r) => ({ ...r }));

    const related = db
      .prepare(`
        SELECT
          p.*, r.name AS region_name, r.slug AS region_slug,
          r.type AS region_type, r.region_zone AS region_zone,
          (SELECT COUNT(*) FROM spots s WHERE s.place_id = p.id) AS spot_count,
          0 AS is_bookmarked
        FROM places p
        JOIN regions r ON r.id = p.region_id
        WHERE p.id != ? AND (p.category = ? OR r.region_zone = ?)
        ORDER BY CASE WHEN p.category = ? THEN 0 ELSE 1 END, p.rating DESC
        LIMIT 4
      `)
      .all(row.id, row.category, row.region_zone, row.category)
      .map(rowToPlace);

    const guide = enrichPlaceGuide(row, row.region_name, row.region_zone, spots);

    return res.json({
      place: {
        ...rowToPlace(row),
        regionCapital: row.region_capital,
        regionDescription: row.region_description,
        spotCount: guide.spots.length,
        spots: guide.spots,
        reviews,
        guide,
      },
      related,
    });
  });

  // Add review & atomically recalculate destination rating
  router.post('/places/:placeId/reviews', requireAuth, (req, res) => {
    const placeId = parseInt(req.params.placeId, 10);
    const rating = parseInt(req.body?.rating, 10);
    const comment = cleanString(req.body?.comment, 800);

    if (!Number.isFinite(placeId)) {
      return res.status(400).json({ error: 'Invalid destination ID.' });
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
    }
    if (comment.length < 8) {
      return res.status(400).json({ error: 'Please write at least 8 characters in your review.' });
    }

    const place = db.prepare('SELECT id, city FROM places WHERE id = ?').get(placeId);
    if (!place) return res.status(404).json({ error: 'Destination not found.' });

    const info = db
      .prepare('INSERT INTO reviews (place_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)')
      .run(placeId, req.user.id, req.user.name, rating, comment);

    const agg = db
      .prepare('SELECT COUNT(*) AS count, ROUND(AVG(rating), 1) AS avgRating FROM reviews WHERE place_id = ?')
      .get(placeId);

    db.prepare('UPDATE places SET review_count = ?, rating = ? WHERE id = ?').run(
      agg.count,
      agg.avgRating ?? rating,
      placeId
    );

    db.prepare(`
      INSERT INTO analytics_events (event_type, place_id, user_id, metadata_json)
      VALUES ('review_submit', ?, ?, ?)
    `).run(placeId, req.user.id, JSON.stringify({ rating }));

    logAudit(db, {
      actor: req.user,
      action: 'REVIEW_CREATE',
      entityType: 'review',
      entityId: info.lastInsertRowid,
      details: { placeId, city: place.city, rating },
    });

    const created = db
      .prepare('SELECT id, user_id AS userId, user_name AS userName, rating, comment, created_at AS createdAt FROM reviews WHERE id = ?')
      .get(Number(info.lastInsertRowid));

    return res.status(201).json({
      review: { ...created },
      rating: agg.avgRating,
      reviewCount: agg.count,
    });
  });

  // Delete review (owner or admin)
  router.delete('/reviews/:reviewId', requireAuth, (req, res) => {
    const reviewId = parseInt(req.params.reviewId, 10);
    const review = db.prepare('SELECT * FROM reviews WHERE id = ?').get(reviewId);
    if (!review) return res.status(404).json({ error: 'Review not found.' });

    if (review.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only delete your own reviews.' });
    }

    db.prepare('DELETE FROM reviews WHERE id = ?').run(reviewId);
    const agg = db
      .prepare('SELECT COUNT(*) AS count, ROUND(AVG(rating), 1) AS avgRating FROM reviews WHERE place_id = ?')
      .get(review.place_id);
    db.prepare('UPDATE places SET review_count = ?, rating = COALESCE(?, 4.5) WHERE id = ?').run(
      agg.count,
      agg.avgRating,
      review.place_id
    );

    logAudit(db, {
      actor: req.user,
      action: 'REVIEW_DELETE',
      entityType: 'review',
      entityId: reviewId,
      details: { placeId: review.place_id },
    });

    return res.json({ deleted: true, rating: agg.avgRating ?? 4.5, reviewCount: agg.count });
  });

  // Flat-query nested /states endpoint (eliminates legacy N+1!)
  router.get('/states', (_req, res) => {
    const regions = db.prepare('SELECT id, name, slug, type, region_zone FROM regions ORDER BY name').all();
    const places = db.prepare('SELECT id, region_id AS state_id, city, slug, category, img, avg_daily_cost_inr, rating FROM places ORDER BY city').all();
    const spots = db.prepare('SELECT id, place_id, name, points_json FROM spots ORDER BY id').all();

    const spotsByPlace = new Map();
    for (const s of spots) {
      if (!spotsByPlace.has(s.place_id)) spotsByPlace.set(s.place_id, []);
      let points = [];
      try {
        points = JSON.parse(s.points_json || '[]');
      } catch {
        points = [];
      }
      spotsByPlace.get(s.place_id).push({ id: s.id, place_id: s.place_id, name: s.name, points });
    }

    const placesByRegion = new Map();
    for (const p of places) {
      if (!placesByRegion.has(p.state_id)) placesByRegion.set(p.state_id, []);
      placesByRegion.get(p.state_id).push({ ...p, spots: spotsByPlace.get(p.id) || [] });
    }

    const nested = regions.map((r) => ({ ...r, places: placesByRegion.get(r.id) || [] }));
    return res.json(nested);
  });

  return router;
}

module.exports = createCatalogRouter;
