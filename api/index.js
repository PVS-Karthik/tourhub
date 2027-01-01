const { createDatabase } = require('../backend/db/database');
const { createApp } = require('../backend/server');

let cachedApp = null;

function getApp() {
  if (!cachedApp) {
    const dbPath = process.env.SQLITE_DB_PATH || '/tmp/tourhub.sqlite';
    const db = createDatabase(dbPath);
    cachedApp = createApp(db);
  }
  return cachedApp;
}

module.exports = (req, res) => {
  const app = getApp();
  return app(req, res);
};
