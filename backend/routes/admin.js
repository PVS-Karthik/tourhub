const express = require('express');
const { requireAuth, requireRole, optionalAuth } = require('../middleware/auth');
const { cleanString, slugify, isValidUrlOrEmpty, csvEscape } = require('../middleware/security');
const { logAudit } = require('../db/database');

function buildAnalyticsSnapshot(db) {
  const kpis = db
    .prepare(`
      SELECT
        (SELECT COUNT(*) FROM regions) AS totalRegions,
        (SELECT COUNT(*) FROM places) AS totalPlaces,
        (SELECT COUNT(*) FROM spots) AS totalSpots,
        (SELECT COUNT(*) FROM users) AS totalUsers,
        (SELECT COUNT(*) FROM itineraries) AS totalItineraries,
        (SELECT COUNT(*) FROM bookmarks) AS totalBookmarks,
        (SELECT COUNT(*) FROM reviews) AS totalReviews,
        (SELECT COALESCE(SUM(views_count), 0) FROM places) AS totalPlaceViews,
        (SELECT ROUND(AVG(rating), 2) FROM places) AS avgRating,
        (SELECT COUNT(*) FROM analytics_events WHERE event_type IN ('search', 'zero_result_search')) AS totalSearches,
        (SELECT COUNT(*) FROM analytics_events WHERE event_type = 'zero_result_search') AS zeroResultSearches,
        (SELECT COUNT(*) FROM analytics_events WHERE event_type = 'place_view') AS trackedPlaceViews,
        (SELECT COUNT(*) FROM analytics_events WHERE event_type = 'page_view') AS trackedPageViews
    `)
    .get();

  const zeroResultRate =
    kpis.totalSearches > 0
      ? Number(((kpis.zeroResultSearches / kpis.totalSearches) * 100).toFixed(1))
      : 0;

  const topPlaces = db
    .prepare(`
      SELECT p.id, p.city, p.slug, r.name AS regionName, p.category,
             p.views_count AS views, p.rating, p.review_count AS reviews,
             p.avg_daily_cost_inr AS dailyCost
      FROM places p
      JOIN regions r ON r.id = p.region_id
      ORDER BY p.views_count DESC, p.rating DESC
      LIMIT 10
    `)
    .all()
    .map((r) => ({ ...r }));

  const categoryBreakdown = db
    .prepare(`
      SELECT category, COUNT(*) AS places, SUM(views_count) AS views, ROUND(AVG(avg_daily_cost_inr)) AS avgCost
      FROM places
      GROUP BY category
      ORDER BY views DESC
    `)
    .all()
    .map((r) => ({ ...r }));

  const zoneBreakdown = db
    .prepare(`
      SELECT r.region_zone AS zone, COUNT(p.id) AS places, COALESCE(SUM(p.views_count), 0) AS views
      FROM regions r
      LEFT JOIN places p ON p.region_id = r.id
      GROUP BY r.region_zone
      ORDER BY views DESC
    `)
    .all()
    .map((r) => ({ ...r }));

  const contentGaps = db
    .prepare(`
      SELECT search_query AS query, COUNT(*) AS searches, MAX(created_at) AS lastSearched
      FROM analytics_events
      WHERE event_type = 'zero_result_search' AND search_query IS NOT NULL AND search_query != ''
      GROUP BY search_query
      ORDER BY searches DESC, lastSearched DESC
      LIMIT 10
    `)
    .all()
    .map((r) => ({ ...r }));

  const utmAttribution = db
    .prepare(`
      SELECT
        COALESCE(NULLIF(utm_source, ''), 'direct') AS source,
        COALESCE(NULLIF(utm_medium, ''), 'none') AS medium,
        COALESCE(NULLIF(utm_campaign, ''), 'organic') AS campaign,
        COUNT(*) AS events,
        SUM(CASE WHEN event_type = 'place_view' THEN 1 ELSE 0 END) AS placeViews,
        SUM(CASE WHEN event_type = 'bookmark_toggle' THEN 1 ELSE 0 END) AS saves,
        SUM(CASE WHEN event_type = 'itinerary_add' THEN 1 ELSE 0 END) AS tripAdds
      FROM analytics_events
      GROUP BY source, medium, campaign
      ORDER BY events DESC
      LIMIT 10
    `)
    .all()
    .map((r) => ({ ...r }));

  const dailyTrend = db
    .prepare(`
      SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS events,
             SUM(CASE WHEN event_type = 'place_view' THEN 1 ELSE 0 END) AS views
      FROM analytics_events
      WHERE created_at >= datetime('now', '-14 days')
      GROUP BY day
      ORDER BY day ASC
    `)
    .all()
    .map((r) => ({ ...r }));

  const funnelBase = Math.max(1, kpis.trackedPlaceViews);
  const funnel = [
    { stage: 'Destination Views', count: kpis.trackedPlaceViews, pct: 100 },
    { stage: 'Searches Performed', count: kpis.totalSearches, pct: Math.min(100, Math.round((kpis.totalSearches / funnelBase) * 100)) },
    { stage: 'Wishlist Saves', count: kpis.totalBookmarks, pct: Math.min(100, Math.round((kpis.totalBookmarks / funnelBase) * 100)) },
    { stage: 'Trips Created', count: kpis.totalItineraries, pct: Math.min(100, Math.round((kpis.totalItineraries / funnelBase) * 100)) },
    { stage: 'Reviews Published', count: kpis.totalReviews, pct: Math.min(100, Math.round((kpis.totalReviews / funnelBase) * 100)) },
  ];

  return {
    kpis: { ...kpis, zeroResultRate },
    topPlaces,
    categoryBreakdown,
    zoneBreakdown,
    contentGaps,
    utmAttribution,
    dailyTrend,
    funnel,
  };
}

function createAdminRouter(db) {
  const router = express.Router();

  // Public client telemetry endpoint (UTM + page views)
  router.post('/analytics/event', optionalAuth, (req, res) => {
    const allowedEvents = new Set(['page_view', 'filter_apply', 'share_click', 'export_csv']);
    const eventType = cleanString(req.body?.eventType, 40);
    if (!allowedEvents.has(eventType)) {
      return res.status(400).json({ error: 'Unsupported event type.' });
    }
    const placeId = Number.isFinite(Number(req.body?.placeId)) ? Number(req.body.placeId) : null;
    db.prepare(`
      INSERT INTO analytics_events (
        event_type, place_id, user_id, utm_source, utm_medium, utm_campaign, metadata_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      eventType,
      placeId,
      req.user?.id ?? null,
      cleanString(req.body?.utmSource, 60) || 'direct',
      cleanString(req.body?.utmMedium, 60) || 'none',
      cleanString(req.body?.utmCampaign, 80) || 'organic',
      JSON.stringify(req.body?.metadata || {})
    );
    return res.status(201).json({ recorded: true });
  });

  // Protected Admin Analytics
  router.get('/admin/analytics', requireAuth, requireRole('admin'), (_req, res) => {
    return res.json(buildAnalyticsSnapshot(db));
  });

  router.get('/admin/analytics/export.csv', requireAuth, requireRole('admin'), (_req, res) => {
    const snapshot = buildAnalyticsSnapshot(db);
    const lines = [
      ['Rank', 'City', 'Region', 'Category', 'Views', 'Rating', 'Reviews', 'Daily Cost (INR)'].map(csvEscape).join(','),
    ];
    snapshot.topPlaces.forEach((p, idx) => {
      lines.push(
        [idx + 1, p.city, p.regionName, p.category, p.views, p.rating, p.reviews, p.dailyCost].map(csvEscape).join(',')
      );
    });
    lines.push('');
    lines.push(['UTM Source', 'Medium', 'Campaign', 'Events', 'Place Views', 'Saves', 'Trip Adds'].map(csvEscape).join(','));
    snapshot.utmAttribution.forEach((u) => {
      lines.push([u.source, u.medium, u.campaign, u.events, u.placeViews, u.saves, u.tripAdds].map(csvEscape).join(','));
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="tourhub-analytics-report.csv"');
    return res.send(lines.join('\n'));
  });

  router.get('/admin/audit-logs', requireAuth, requireRole('admin'), (req, res) => {
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 40));
    const logs = db
      .prepare(`
        SELECT id, actor_email AS actorEmail, actor_role AS actorRole,
               action, entity_type AS entityType, entity_id AS entityId,
               details_json AS detailsJson, created_at AS createdAt
        FROM audit_logs
        ORDER BY id DESC
        LIMIT ?
      `)
      .all(limit)
      .map((row) => ({ ...row }));
    return res.json({ logs });
  });

  // CMS: Create Place
  router.post('/admin/places', requireAuth, requireRole('admin'), (req, res) => {
    const regionId = parseInt(req.body?.regionId, 10);
    const city = cleanString(req.body?.city, 100);
    const category = cleanString(req.body?.category, 40) || 'Nature';
    const img = cleanString(req.body?.img, 500);
    const summary = cleanString(req.body?.summary, 600);
    const avgDailyCostInr = Math.max(500, Math.min(50000, parseInt(req.body?.avgDailyCostInr, 10) || 3000));
    const recommendedDays = Math.max(1, Math.min(14, parseInt(req.body?.recommendedDays, 10) || 2));
    const bestSeason = cleanString(req.body?.bestSeason, 40) || 'Oct–Mar';

    if (!Number.isFinite(regionId) || city.length < 2) {
      return res.status(400).json({ error: 'Valid regionId and city name are required.' });
    }
    if (!isValidUrlOrEmpty(img)) {
      return res.status(400).json({ error: 'Image URL must use http or https.' });
    }
    const region = db.prepare('SELECT id, name FROM regions WHERE id = ?').get(regionId);
    if (!region) return res.status(404).json({ error: 'Region not found.' });

    const slug = slugify(city);
    const existingSlug = db.prepare('SELECT id FROM places WHERE slug = ?').get(slug);
    const finalSlug = existingSlug ? `${slug}-${Date.now().toString(36)}` : slug;

    const seoTitle = `${city} Travel Guide (${region.name}) | TourHub`;
    const seoDescription = summary || `Explore ${city}, ${region.name}. Estimated daily budget ₹${avgDailyCostInr}.`;

    const result = db
      .prepare(`
        INSERT INTO places (
          region_id, city, slug, category, img, summary, avg_daily_cost_inr,
          recommended_days, best_season, seo_title, seo_description, is_featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        regionId,
        city,
        finalSlug,
        category,
        img || 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
        summary || `${city} is a scenic ${category.toLowerCase()} destination in ${region.name}.`,
        avgDailyCostInr,
        recommendedDays,
        bestSeason,
        seoTitle,
        seoDescription,
        req.body?.isFeatured ? 1 : 0
      );

    const placeId = Number(result.lastInsertRowid);
    if (Array.isArray(req.body?.spots)) {
      const insertSpot = db.prepare(
        'INSERT INTO spots (place_id, name, entry_fee_inr, avg_duration_hrs, points_json) VALUES (?, ?, ?, ?, ?)'
      );
      for (const s of req.body.spots.slice(0, 12)) {
        const sName = cleanString(s?.name, 120);
        if (sName) {
          insertSpot.run(
            placeId,
            sName,
            Math.max(0, parseInt(s?.entryFeeInr, 10) || 0),
            2.0,
            JSON.stringify(Array.isArray(s?.points) ? s.points.slice(0, 8) : [])
          );
        }
      }
    }

    logAudit(db, {
      actor: req.user,
      action: 'PLACE_CREATE',
      entityType: 'place',
      entityId: placeId,
      details: { city, region: region.name, category },
    });

    const created = db.prepare('SELECT * FROM places WHERE id = ?').get(placeId);
    return res.status(201).json({ place: { ...created } });
  });

  // CMS: Update Place
  router.put('/admin/places/:id', requireAuth, requireRole('admin'), (req, res) => {
    const id = parseInt(req.params.id, 10);
    const existing = db.prepare('SELECT * FROM places WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Destination not found.' });

    const city = req.body?.city !== undefined ? cleanString(req.body.city, 100) : existing.city;
    const category = req.body?.category !== undefined ? cleanString(req.body.category, 40) : existing.category;
    const img = req.body?.img !== undefined ? cleanString(req.body.img, 500) : existing.img;
    const summary = req.body?.summary !== undefined ? cleanString(req.body.summary, 600) : existing.summary;
    const avgDailyCostInr =
      req.body?.avgDailyCostInr !== undefined
        ? Math.max(500, Math.min(50000, parseInt(req.body.avgDailyCostInr, 10) || existing.avg_daily_cost_inr))
        : existing.avg_daily_cost_inr;
    const recommendedDays =
      req.body?.recommendedDays !== undefined
        ? Math.max(1, Math.min(14, parseInt(req.body.recommendedDays, 10) || existing.recommended_days))
        : existing.recommended_days;
    const bestSeason = req.body?.bestSeason !== undefined ? cleanString(req.body.bestSeason, 40) : existing.best_season;
    const isFeatured = req.body?.isFeatured !== undefined ? (req.body.isFeatured ? 1 : 0) : existing.is_featured;

    if (!isValidUrlOrEmpty(img)) {
      return res.status(400).json({ error: 'Image URL must use http or https.' });
    }

    db.prepare(`
      UPDATE places
      SET city = ?, category = ?, img = ?, summary = ?, avg_daily_cost_inr = ?,
          recommended_days = ?, best_season = ?, is_featured = ?
      WHERE id = ?
    `).run(city || existing.city, category, img, summary, avgDailyCostInr, recommendedDays, bestSeason, isFeatured, id);

    logAudit(db, {
      actor: req.user,
      action: 'PLACE_UPDATE',
      entityType: 'place',
      entityId: id,
      details: { city, category, avgDailyCostInr },
    });

    const updated = db.prepare('SELECT * FROM places WHERE id = ?').get(id);
    return res.json({ place: { ...updated } });
  });

  // CMS: Delete Place
  router.delete('/admin/places/:id', requireAuth, requireRole('admin'), (req, res) => {
    const id = parseInt(req.params.id, 10);
    const existing = db.prepare('SELECT id, city FROM places WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Destination not found.' });

    db.prepare('DELETE FROM places WHERE id = ?').run(id);
    logAudit(db, {
      actor: req.user,
      action: 'PLACE_DELETE',
      entityType: 'place',
      entityId: id,
      details: { city: existing.city },
    });
    return res.json({ deleted: true });
  });

  return router;
}

module.exports = createAdminRouter;
