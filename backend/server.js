const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getDb } = require('./db/database');
const { securityHeaders, requestLogger } = require('./middleware/security');
const createAuthRouter = require('./routes/auth');
const createCatalogRouter = require('./routes/catalog');
const createPlannerRouter = require('./routes/planner');
const createAdminRouter = require('./routes/admin');
const createWeatherRouter = require('./routes/weather');
const createGuideRouter = require('./routes/guide');

function createApp(customDb) {
  const db = customDb || getDb();
  const app = express();

  app.disable('x-powered-by');
  app.use(securityHeaders);
  app.use(requestLogger);

  const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
    : true;
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));

  // Health endpoint
  const healthHandler = (_req, res) => {
    try {
      const counts = db
        .prepare(`
          SELECT
            (SELECT COUNT(*) FROM regions) AS regions,
            (SELECT COUNT(*) FROM places) AS places,
            (SELECT COUNT(*) FROM spots) AS spots
        `)
        .get();
      return res.json({
        status: 'ok',
        service: 'tourhub-api',
        version: '2.0.0',
        database: 'sqlite',
        counts: { ...counts },
        uptimeSec: Math.round(process.uptime()),
      });
    } catch (err) {
      return res.status(500).json({ status: 'error', error: 'Database unavailable' });
    }
  };

  app.get('/api/health', healthHandler);
  app.get('/health', healthHandler);

  // Dynamic SEO sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.PUBLIC_SITE_URL || `${req.protocol}://${req.get('host')}`;
    const places = db.prepare('SELECT slug FROM places ORDER BY views_count DESC').all();
    const urls = [
      `${baseUrl}/`,
      `${baseUrl}/planner`,
      `${baseUrl}/saved`,
      ...places.map((p) => `${baseUrl}/places/${p.slug}`),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc><changefreq>weekly</changefreq></url>`)
      .join('\n')}\n</urlset>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    return res.send(xml);
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.PUBLIC_SITE_URL || `${req.protocol}://${req.get('host')}`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // API Routers
  const catalogRouter = createCatalogRouter(db);
  app.use('/api/auth', createAuthRouter(db));
  app.use('/api', catalogRouter);
  app.use('/api', createWeatherRouter(db));
  app.use('/api', createGuideRouter(db));
  app.use('/api', createPlannerRouter(db));
  app.use('/api', createAdminRouter(db));

  // Backward-compatible legacy route (/states only so SPA /places/:slug serves HTML)
  app.use('/states', (req, res, next) => {
    req.url = `/states${req.url === '/' ? '' : req.url}`;
    return catalogRouter(req, res, next);
  });

  // Serve React production build when present
  const buildDir = path.join(__dirname, '..', 'build');
  if (fs.existsSync(buildDir)) {
    app.use(express.static(buildDir));
    app.get(/^(?!\/api\/|\/states|\/health|\/sitemap\.xml|\/robots\.txt).*/, (_req, res) => {
      res.sendFile(path.join(buildDir, 'index.html'));
    });
  }

  // API 404 handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Global error handler
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
    console.error('Unhandled error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  });

  return app;
}

if (require.main === module && !process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`TourHub API v2.0 running on http://localhost:${PORT}`);
  });
}

module.exports = process.env.VERCEL ? createApp() : { createApp };
