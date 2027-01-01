const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { cleanString, csvEscape } = require('../middleware/security');
const { calculateItineraryBudget, logAudit } = require('../db/database');

function loadItineraryWithItems(db, itineraryRow) {
  const items = db
    .prepare(`
      SELECT
        ii.id,
        ii.itinerary_id AS itineraryId,
        ii.place_id AS placeId,
        ii.day_number AS dayNumber,
        ii.days_allocated AS days_allocated,
        ii.visited,
        ii.note,
        p.city,
        p.slug,
        p.img,
        p.category,
        p.best_season AS bestSeason,
        p.avg_daily_cost_inr,
        p.rating,
        r.name AS regionName,
        COALESCE((SELECT SUM(s.entry_fee_inr) FROM spots s WHERE s.place_id = p.id), 0) AS total_entry_fees
      FROM itinerary_items ii
      JOIN places p ON p.id = ii.place_id
      JOIN regions r ON r.id = p.region_id
      WHERE ii.itinerary_id = ?
      ORDER BY ii.day_number ASC, ii.id ASC
    `)
    .all(itineraryRow.id)
    .map((item) => ({
      ...item,
      daysAllocated: item.days_allocated,
      avgDailyCostInr: item.avg_daily_cost_inr,
      totalEntryFees: item.total_entry_fees,
      visited: Boolean(item.visited),
    }));

  const budget = calculateItineraryBudget(
    items,
    itineraryRow.travelers,
    itineraryRow.budget_tier
  );

  return {
    id: itineraryRow.id,
    title: itineraryRow.title,
    travelers: itineraryRow.travelers,
    budgetTier: itineraryRow.budget_tier,
    startDate: itineraryRow.start_date,
    notes: itineraryRow.notes,
    createdAt: itineraryRow.created_at,
    updatedAt: itineraryRow.updated_at,
    items,
    budget,
  };
}

function createPlannerRouter(db) {
  const router = express.Router();

  // ---- Bookmarks ----
  router.get('/bookmarks', requireAuth, (req, res) => {
    const rows = db
      .prepare(`
        SELECT
          p.id, p.city, p.slug, p.category, p.img, p.summary,
          p.avg_daily_cost_inr AS avgDailyCostInr,
          p.recommended_days AS recommendedDays,
          p.best_season AS bestSeason,
          p.rating, p.review_count AS reviewCount, p.views_count AS viewsCount,
          r.name AS regionName, r.slug AS regionSlug, r.region_zone AS regionZone,
          (SELECT COUNT(*) FROM spots s WHERE s.place_id = p.id) AS spotCount,
          b.created_at AS savedAt
        FROM bookmarks b
        JOIN places p ON p.id = b.place_id
        JOIN regions r ON r.id = p.region_id
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
      `)
      .all(req.user.id)
      .map((r) => ({ ...r, isBookmarked: true }));

    return res.json({ bookmarks: rows });
  });

  router.post('/bookmarks/toggle', requireAuth, (req, res) => {
    const placeId = parseInt(req.body?.placeId, 10);
    if (!Number.isFinite(placeId)) {
      return res.status(400).json({ error: 'Valid placeId is required.' });
    }
    const place = db.prepare('SELECT id FROM places WHERE id = ?').get(placeId);
    if (!place) return res.status(404).json({ error: 'Destination not found.' });

    const existing = db
      .prepare('SELECT id FROM bookmarks WHERE user_id = ? AND place_id = ?')
      .get(req.user.id, placeId);

    let isBookmarked;
    if (existing) {
      db.prepare('DELETE FROM bookmarks WHERE id = ?').run(existing.id);
      isBookmarked = false;
    } else {
      db.prepare('INSERT INTO bookmarks (user_id, place_id) VALUES (?, ?)').run(req.user.id, placeId);
      isBookmarked = true;
    }

    db.prepare(`
      INSERT INTO analytics_events (event_type, place_id, user_id, metadata_json)
      VALUES ('bookmark_toggle', ?, ?, ?)
    `).run(placeId, req.user.id, JSON.stringify({ isBookmarked }));

    return res.json({ placeId, isBookmarked });
  });

  // ---- Itineraries (Trip Planner) ----
  router.get('/itineraries', requireAuth, (req, res) => {
    const rows = db
      .prepare('SELECT * FROM itineraries WHERE user_id = ? ORDER BY updated_at DESC, id DESC')
      .all(req.user.id);
    const itineraries = rows.map((row) => loadItineraryWithItems(db, row));
    return res.json({ itineraries });
  });

  router.post('/itineraries', requireAuth, (req, res) => {
    const title = cleanString(req.body?.title, 100);
    const travelers = Math.min(20, Math.max(1, parseInt(req.body?.travelers, 10) || 2));
    const budgetTier = ['budget', 'standard', 'comfort'].includes(req.body?.budgetTier)
      ? req.body.budgetTier
      : 'standard';
    const startDate = cleanString(req.body?.startDate, 20) || null;
    const notes = cleanString(req.body?.notes, 500);

    if (title.length < 2) {
      return res.status(400).json({ error: 'Trip title must be at least 2 characters.' });
    }

    const result = db
      .prepare(`
        INSERT INTO itineraries (user_id, title, travelers, budget_tier, start_date, notes)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(req.user.id, title, travelers, budgetTier, startDate, notes);

    const createdRow = db.prepare('SELECT * FROM itineraries WHERE id = ?').get(Number(result.lastInsertRowid));
    logAudit(db, {
      actor: req.user,
      action: 'ITINERARY_CREATE',
      entityType: 'itinerary',
      entityId: createdRow.id,
      details: { title, travelers, budgetTier },
    });
    return res.status(201).json({ itinerary: loadItineraryWithItems(db, createdRow) });
  });

  router.patch('/itineraries/:id', requireAuth, (req, res) => {
    const id = parseInt(req.params.id, 10);
    const row = db.prepare('SELECT * FROM itineraries WHERE id = ? AND user_id = ?').get(id, req.user.id);
    if (!row) return res.status(404).json({ error: 'Trip not found.' });

    const title = req.body?.title !== undefined ? cleanString(req.body.title, 100) : row.title;
    const travelers =
      req.body?.travelers !== undefined
        ? Math.min(20, Math.max(1, parseInt(req.body.travelers, 10) || row.travelers))
        : row.travelers;
    const budgetTier = ['budget', 'standard', 'comfort'].includes(req.body?.budgetTier)
      ? req.body.budgetTier
      : row.budget_tier;
    const startDate =
      req.body?.startDate !== undefined ? cleanString(req.body.startDate, 20) || null : row.start_date;
    const notes = req.body?.notes !== undefined ? cleanString(req.body.notes, 500) : row.notes;

    db.prepare(`
      UPDATE itineraries
      SET title = ?, travelers = ?, budget_tier = ?, start_date = ?, notes = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(title || row.title, travelers, budgetTier, startDate, notes, id);

    const updated = db.prepare('SELECT * FROM itineraries WHERE id = ?').get(id);
    return res.json({ itinerary: loadItineraryWithItems(db, updated) });
  });

  router.delete('/itineraries/:id', requireAuth, (req, res) => {
    const id = parseInt(req.params.id, 10);
    const row = db.prepare('SELECT id FROM itineraries WHERE id = ? AND user_id = ?').get(id, req.user.id);
    if (!row) return res.status(404).json({ error: 'Trip not found.' });
    db.prepare('DELETE FROM itineraries WHERE id = ?').run(id);
    return res.json({ deleted: true });
  });

  router.post('/itineraries/:id/items', requireAuth, (req, res) => {
    const itineraryId = parseInt(req.params.id, 10);
    const trip = db
      .prepare('SELECT * FROM itineraries WHERE id = ? AND user_id = ?')
      .get(itineraryId, req.user.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found.' });

    const placeId = parseInt(req.body?.placeId, 10);
    const place = db
      .prepare('SELECT id, recommended_days, city FROM places WHERE id = ?')
      .get(placeId);
    if (!place) return res.status(404).json({ error: 'Destination not found.' });

    const daysAllocated = Math.min(14, Math.max(1, parseInt(req.body?.daysAllocated, 10) || place.recommended_days || 2));
    const note = cleanString(req.body?.note, 300);

    const maxDayRow = db
      .prepare('SELECT COALESCE(MAX(day_number + days_allocated), 1) AS nextDay FROM itinerary_items WHERE itinerary_id = ?')
      .get(itineraryId);

    const existing = db
      .prepare('SELECT id FROM itinerary_items WHERE itinerary_id = ? AND place_id = ?')
      .get(itineraryId, placeId);

    if (existing) {
      db.prepare("UPDATE itinerary_items SET days_allocated = ?, note = COALESCE(NULLIF(?, ''), note) WHERE id = ?").run(
        daysAllocated,
        note,
        existing.id
      );
    } else {
      db.prepare(`
        INSERT INTO itinerary_items (itinerary_id, place_id, day_number, days_allocated, visited, note)
        VALUES (?, ?, ?, ?, 0, ?)
      `).run(itineraryId, placeId, Number(maxDayRow?.nextDay || 1), daysAllocated, note);
    }

    db.prepare("UPDATE itineraries SET updated_at = datetime('now') WHERE id = ?").run(itineraryId);
    db.prepare(`
      INSERT INTO analytics_events (event_type, place_id, user_id)
      VALUES ('itinerary_add', ?, ?)
    `).run(placeId, req.user.id);

    const updatedTrip = db.prepare('SELECT * FROM itineraries WHERE id = ?').get(itineraryId);
    return res.status(201).json({ itinerary: loadItineraryWithItems(db, updatedTrip) });
  });

  router.patch('/itineraries/:id/items/:itemId', requireAuth, (req, res) => {
    const itineraryId = parseInt(req.params.id, 10);
    const itemId = parseInt(req.params.itemId, 10);
    const trip = db
      .prepare('SELECT * FROM itineraries WHERE id = ? AND user_id = ?')
      .get(itineraryId, req.user.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found.' });

    const item = db
      .prepare('SELECT * FROM itinerary_items WHERE id = ? AND itinerary_id = ?')
      .get(itemId, itineraryId);
    if (!item) return res.status(404).json({ error: 'Itinerary stop not found.' });

    const daysAllocated =
      req.body?.daysAllocated !== undefined
        ? Math.min(14, Math.max(1, parseInt(req.body.daysAllocated, 10) || item.days_allocated))
        : item.days_allocated;
    const dayNumber =
      req.body?.dayNumber !== undefined
        ? Math.max(1, parseInt(req.body.dayNumber, 10) || item.day_number)
        : item.day_number;
    const visited = req.body?.visited !== undefined ? (req.body.visited ? 1 : 0) : item.visited;
    const note = req.body?.note !== undefined ? cleanString(req.body.note, 300) : item.note;

    db.prepare(`
      UPDATE itinerary_items SET day_number = ?, days_allocated = ?, visited = ?, note = ? WHERE id = ?
    `).run(dayNumber, daysAllocated, visited, note, itemId);
    db.prepare("UPDATE itineraries SET updated_at = datetime('now') WHERE id = ?").run(itineraryId);

    const updatedTrip = db.prepare('SELECT * FROM itineraries WHERE id = ?').get(itineraryId);
    return res.json({ itinerary: loadItineraryWithItems(db, updatedTrip) });
  });

  router.delete('/itineraries/:id/items/:itemId', requireAuth, (req, res) => {
    const itineraryId = parseInt(req.params.id, 10);
    const itemId = parseInt(req.params.itemId, 10);
    const trip = db
      .prepare('SELECT * FROM itineraries WHERE id = ? AND user_id = ?')
      .get(itineraryId, req.user.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found.' });

    db.prepare('DELETE FROM itinerary_items WHERE id = ? AND itinerary_id = ?').run(itemId, itineraryId);
    db.prepare("UPDATE itineraries SET updated_at = datetime('now') WHERE id = ?").run(itineraryId);

    const updatedTrip = db.prepare('SELECT * FROM itineraries WHERE id = ?').get(itineraryId);
    return res.json({ itinerary: loadItineraryWithItems(db, updatedTrip) });
  });

  router.get('/itineraries/:id/export.csv', requireAuth, (req, res) => {
    const id = parseInt(req.params.id, 10);
    const tripRow = db
      .prepare('SELECT * FROM itineraries WHERE id = ? AND user_id = ?')
      .get(id, req.user.id);
    if (!tripRow) return res.status(404).json({ error: 'Trip not found.' });

    const trip = loadItineraryWithItems(db, tripRow);
    const lines = [
      ['Day', 'City', 'Region', 'Category', 'Days Allocated', 'Daily Cost (INR)', 'Best Season', 'Visited', 'Notes']
        .map(csvEscape)
        .join(','),
    ];
    for (const item of trip.items) {
      lines.push(
        [
          item.dayNumber,
          item.city,
          item.regionName,
          item.category,
          item.daysAllocated,
          item.avgDailyCostInr,
          item.bestSeason,
          item.visited ? 'Yes' : 'No',
          item.note,
        ]
          .map(csvEscape)
          .join(',')
      );
    }
    lines.push('');
    lines.push(['Budget Summary', `Travelers: ${trip.travelers}`, `Tier: ${trip.budgetTier}`, `Total INR: ${trip.budget.total}`, `Per Person INR: ${trip.budget.perPerson}`].map(csvEscape).join(','));

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="tourhub-trip-${trip.id}.csv"`);
    return res.send(lines.join('\n'));
  });

  return router;
}

module.exports = createPlannerRouter;
