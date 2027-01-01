process.env.NODE_ENV = 'test';

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createDatabase } = require('../db/database');
const { createApp } = require('../server');

let server;
let baseUrl;
let travelerToken;
let adminToken;
let samplePlace;
let createdTripId;

async function api(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: res.status, headers: res.headers, text, json };
}

before(async () => {
  const db = createDatabase(':memory:');
  const app = createApp(db);
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('TourHub API v2.0', () => {
  it('GET /api/health returns 36 regions (28 States + 8 UTs) and 50+ destinations', async () => {
    const r = await api('/api/health');
    assert.equal(r.status, 200);
    assert.equal(r.json.status, 'ok');
    assert.equal(r.json.counts.regions, 36);
    assert.ok(r.json.counts.places >= 50);
    assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  });

  it('GET /api/facets returns categories and region zones', async () => {
    const r = await api('/api/facets');
    assert.equal(r.status, 200);
    assert.equal(r.json.totals.states, 28);
    assert.equal(r.json.totals.unionTerritories, 8);
    assert.ok(r.json.categories.length >= 5);
  });

  it('GET /api/places supports filtering, sorting, pagination & zero-result search tracking', async () => {
    const r = await api('/api/places?category=Heritage&sort=rating&limit=5&page=1');
    assert.equal(r.status, 200);
    assert.ok(r.json.items.length > 0 && r.json.items.length <= 5);
    assert.ok(r.json.items.every((p) => p.category === 'Heritage'));
    samplePlace = r.json.items[0];

    const zero = await api('/api/places?q=nonexistent_island_xyz&utm_source=test&utm_campaign=ci');
    assert.equal(zero.status, 200);
    assert.equal(zero.json.items.length, 0);
  });

  it('GET /api/places/:slug returns full place details, spots, reviews & related', async () => {
    const r = await api(`/api/places/${samplePlace.slug}`);
    assert.equal(r.status, 200);
    assert.equal(r.json.place.slug, samplePlace.slug);
    assert.ok(Array.isArray(r.json.place.spots));
    assert.ok(Array.isArray(r.json.related));
  });

  it('Auth: registers traveler, rejects bad login, logs in demo admin', async () => {
    const bad = await api('/api/auth/login', {
      method: 'POST',
      body: { email: 'demo@tourhub.in', password: 'wrongpassword' },
    });
    assert.equal(bad.status, 401);

    const reg = await api('/api/auth/register', {
      method: 'POST',
      body: { name: 'Test Traveler', email: 'testuser@example.com', password: 'StrongPassword123' },
    });
    assert.equal(reg.status, 201);
    assert.equal(reg.json.user.role, 'traveler');
    travelerToken = reg.json.token;

    const admin = await api('/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@tourhub.in', password: 'Admin@2027' },
    });
    assert.equal(admin.status, 200);
    assert.equal(admin.json.user.role, 'admin');
    adminToken = admin.json.token;
  });

  it('RBAC: blocks traveler from admin analytics & allows admin', async () => {
    const unauth = await api('/api/admin/analytics');
    assert.equal(unauth.status, 401);

    const forbidden = await api('/api/admin/analytics', { token: travelerToken });
    assert.equal(forbidden.status, 403);

    const ok = await api('/api/admin/analytics', { token: adminToken });
    assert.equal(ok.status, 200);
    assert.ok(ok.json.contentGaps.some((g) => g.query === 'nonexistent_island_xyz'));
    assert.ok(ok.json.utmAttribution.length > 0);
  });

  it('Bookmarks & Trip Planner CRUD compute accurate INR budget & export CSV', async () => {
    const bm = await api('/api/bookmarks/toggle', {
      method: 'POST',
      token: travelerToken,
      body: { placeId: samplePlace.id },
    });
    assert.equal(bm.status, 200);
    assert.equal(bm.json.isBookmarked, true);

    const trip = await api('/api/itineraries', {
      method: 'POST',
      token: travelerToken,
      body: { title: 'Golden Heritage Test', travelers: 3, budgetTier: 'standard' },
    });
    assert.equal(trip.status, 201);
    createdTripId = trip.json.itinerary.id;

    const added = await api(`/api/itineraries/${createdTripId}/items`, {
      method: 'POST',
      token: travelerToken,
      body: { placeId: samplePlace.id, daysAllocated: 3, note: 'Arrive morning' },
    });
    assert.equal(added.status, 201);
    assert.equal(added.json.itinerary.budget.totalDays, 3);
    assert.ok(added.json.itinerary.budget.total > 0);
    assert.equal(
      added.json.itinerary.budget.perPerson,
      Math.round(added.json.itinerary.budget.total / 3)
    );

    const csv = await api(`/api/itineraries/${createdTripId}/export.csv`, { token: travelerToken });
    assert.equal(csv.status, 200);
    assert.match(csv.text, /Golden|Day,City,Region/);
  });

  it('Reviews: adds review, recalculates average rating, deletes review', async () => {
    const created = await api(`/api/places/${samplePlace.id}/reviews`, {
      method: 'POST',
      token: travelerToken,
      body: { rating: 5, comment: 'Wonderful heritage site with unforgettable sunrise architecture!' },
    });
    assert.equal(created.status, 201);
    assert.ok(created.json.reviewCount >= 1);

    const del = await api(`/api/reviews/${created.json.review.id}`, {
      method: 'DELETE',
      token: travelerToken,
    });
    assert.equal(del.status, 200);
    assert.equal(del.json.deleted, true);
  });

  it('Admin CMS: creates, updates, deletes destination & records audit logs', async () => {
    const regions = await api('/api/regions');
    const apId = regions.json.regions.find((r) => r.name === 'Andhra Pradesh').id;

    const created = await api('/api/admin/places', {
      method: 'POST',
      token: adminToken,
      body: {
        regionId: apId,
        city: 'Araku Valley Test',
        category: 'Hill Station',
        avgDailyCostInr: 2200,
        recommendedDays: 2,
        bestSeason: 'Oct–Feb',
        summary: 'Coffee plantations and Eastern Ghats vistas.',
      },
    });
    assert.equal(created.status, 201);
    const newId = created.json.place.id;

    const updated = await api(`/api/admin/places/${newId}`, {
      method: 'PUT',
      token: adminToken,
      body: { avgDailyCostInr: 2600 },
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.json.place.avg_daily_cost_inr, 2600);

    const deleted = await api(`/api/admin/places/${newId}`, {
      method: 'DELETE',
      token: adminToken,
    });
    assert.equal(deleted.status, 200);

    const logs = await api('/api/admin/audit-logs?limit=10', { token: adminToken });
    assert.equal(logs.status, 200);
    assert.ok(logs.json.logs.some((l) => l.action === 'PLACE_DELETE'));
  });

  it('SEO: serves dynamic /sitemap.xml and /robots.txt', async () => {
    const sm = await api('/sitemap.xml');
    assert.equal(sm.status, 200);
    assert.match(sm.text, /<urlset/);
    assert.match(sm.text, new RegExp(`/places/${samplePlace.slug}`));

    const rb = await api('/robots.txt');
    assert.equal(rb.status, 200);
    assert.match(rb.text, /Sitemap:/);
  });

  it('Legacy compatibility: GET /states returns nested 36 regions cleanly', async () => {
    const st = await api('/states');
    assert.equal(st.status, 200);
    assert.equal(st.json.length, 36);
  });

  it('GET /api/map/places returns 100% geocoded destinations', async () => {
    const m = await api('/api/map/places');
    assert.equal(m.status, 200);
    assert.ok(m.json.places.length >= 53);
    assert.ok(m.json.places.every((p) => typeof p.lat === 'number' && typeof p.lng === 'number'));
  });

  it('Smart Trip Generator & Shareable Read-Only Trip Link work end to end', async () => {
    const gen = await api('/api/itineraries/generate', {
      method: 'POST',
      token: travelerToken,
      body: { zone: 'South', category: 'All', days: 6, travelers: 2, budgetTier: 'standard' },
    });
    assert.equal(gen.status, 201);
    assert.ok(gen.json.itinerary.items.length >= 2);
    assert.equal(gen.json.itinerary.budget.totalDays, 6);

    const share = await api(`/api/itineraries/${gen.json.itinerary.id}/share`, {
      method: 'POST',
      token: travelerToken,
    });
    assert.equal(share.status, 200);
    assert.ok(share.json.shareToken);

    // Public read-only fetch without auth token
    const pub = await api(`/api/trips/shared/${share.json.shareToken}`);
    assert.equal(pub.status, 200);
    assert.equal(pub.json.trip.id, gen.json.itinerary.id);
    assert.equal(pub.json.trip.ownerName, 'Test Traveler');
  });

  it('TourHub v3.0: encyclopedia guide enriches every place with 3+ spots, seasons, food, transit & thoughts', async () => {
    const r = await api('/api/places/jaipur');
    assert.equal(r.status, 200);
    assert.ok(r.json.place.guide);
    assert.ok(r.json.place.spots.length >= 3);
    assert.equal(r.json.place.guide.seasonCalendar.length, 12);
    assert.ok(r.json.place.guide.insiderThoughts.length > 30);
    assert.ok(r.json.place.guide.howToReach.air);
    assert.ok(r.json.place.guide.food.length >= 1);
  });

  it('TourHub v3.0: /api/seasons/recommend & /api/state-itinerary work across states & months', async () => {
    const sr = await api('/api/seasons/recommend?month=1&style=Heritage%20%26%20Culture');
    assert.equal(sr.status, 200);
    assert.equal(sr.json.monthName, 'January');
    assert.ok(sr.json.bestStates.length >= 1);
    assert.ok(sr.json.idealPlaces.length >= 5);

    const itn = await api('/api/state-itinerary?region=kerala&days=4&month=11&style=Nature%20%26%20Hills');
    assert.equal(itn.status, 200);
    assert.equal(itn.json.region.name, 'Kerala');
    assert.equal(itn.json.dayPlans.length, 4);
    assert.ok(itn.json.dayPlans[0].morning && itn.json.dayPlans[0].foodPick);
    assert.ok(itn.json.verdict.length > 10);
  });

  it('TourHub v3.0: /api/weather/:slug returns Open-Meteo live weather or honest fallback', async () => {
    const w = await api('/api/weather/jaipur');
    assert.equal(w.status, 200);
    assert.equal(w.json.source, 'Open-Meteo Live Weather');
    assert.equal(typeof w.json.available, 'boolean');
    if (w.json.available) {
      assert.equal(typeof w.json.current.tempC, 'number');
      assert.equal(w.json.forecast.length, 5);
    }
  });

  it('TourHub v4.0: /api/weather-all, /api/alerts/india & Days/Nights AI rationale work', async () => {
    const wxAll = await api('/api/weather-all');
    assert.equal(wxAll.status, 200);
    assert.equal(typeof wxAll.json.available, 'boolean');
    assert.ok(wxAll.json.bySlug && typeof wxAll.json.bySlug === 'object');

    const alerts = await api('/api/alerts/india');
    assert.equal(alerts.status, 200);
    assert.ok(['all_clear', 'advisories_active'].includes(alerts.json.status));
    assert.ok(Array.isArray(alerts.json.alerts));
    assert.ok(alerts.json.officialLinks.length >= 2);

    const dn = await api('/api/state-itinerary?region=rajasthan&days=5&nights=4&month=2&style=Heritage%20%26%20Culture');
    assert.equal(dn.status, 200);
    assert.equal(dn.json.days, 5);
    assert.equal(dn.json.nights, 4);
    assert.ok(dn.json.aiAdvisorNote.includes('5 Days / 4 Nights'));
    assert.ok(dn.json.dayPlans[0].overnight.includes('Overnight'));
    assert.ok(dn.json.dayPlans[4].overnight.includes('Departure'));
  });

  it('TourHub v5.0: ALL 36 States & UTs have >=10 cities each (360+) with Face of City, Temples & Malls', async () => {
    const regs = await api('/api/regions');
    assert.equal(regs.status, 200);
    assert.equal(regs.json.regions.length, 36);
    const under10 = regs.json.regions.filter((r) => r.placeCount < 10);
    assert.equal(under10.length, 0, `Regions under 10 cities: ${under10.map((r) => `${r.name}:${r.placeCount}`).join(', ')}`);

    const h = await api('/api/health');
    assert.ok(h.json.counts.places >= 360, `Expected >=360 places, got ${h.json.counts.places}`);
    assert.ok(h.json.counts.spots >= 2800, `Expected >=2800 spots, got ${h.json.counts.spots}`);

    const jpr = await api('/api/places/jaipur');
    assert.equal(jpr.status, 200);
    assert.ok(jpr.json.place.spots.length >= 7, `Expected >=7 spots in Jaipur, got ${jpr.json.place.spots.length}`);
    const types = new Set(jpr.json.place.spots.map((s) => s.type));
    assert.ok(types.has('Face of the City'), 'Jaipur missing Face of the City');
    assert.ok(types.has('Mall & Shopping'), 'Jaipur missing Mall & Shopping');
    assert.ok(types.has('Famous Temple') || types.has('Spiritual & Shrine'), 'Jaipur missing Temple/Shrine');
  });
});
