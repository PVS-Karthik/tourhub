const express = require('express');
const { hashPassword, verifyPassword, signToken, requireAuth } = require('../middleware/auth');
const { cleanString, isValidEmail, createRateLimiter } = require('../middleware/security');
const { logAudit } = require('../db/database');

function createAuthRouter(db) {
  const router = express.Router();
  const authLimiter = createRateLimiter({ windowMs: 60_000, max: 30, keyPrefix: 'auth' });

  router.post('/register', authLimiter, (req, res) => {
    const name = cleanString(req.body?.name, 80);
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const password = String(req.body?.password || '');

    if (name.length < 2) {
      return res.status(400).json({ error: 'Name must be at least 2 characters.' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const passwordHash = hashPassword(password);
    const result = db
      .prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
      .run(name, email, passwordHash, 'traveler');

    const user = { id: Number(result.lastInsertRowid), name, email, role: 'traveler' };
    const token = signToken({ sub: user.id, email: user.email, name: user.name, role: user.role });

    logAudit(db, {
      actor: user,
      action: 'USER_REGISTER',
      entityType: 'user',
      entityId: user.id,
      details: { email: user.email },
    });

    return res.status(201).json({ token, user });
  });

  router.post('/login', authLimiter, (req, res) => {
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const password = String(req.body?.password || '');

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const row = db
      .prepare('SELECT id, name, email, password_hash, role FROM users WHERE email = ?')
      .get(email);

    if (!row || !verifyPassword(password, row.password_hash)) {
      logAudit(db, {
        actor: { email, role: 'guest' },
        action: 'LOGIN_FAILED',
        entityType: 'user',
        details: { email },
      });
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = { id: row.id, name: row.name, email: row.email, role: row.role };
    const token = signToken({ sub: user.id, email: user.email, name: user.name, role: user.role });

    logAudit(db, {
      actor: user,
      action: 'USER_LOGIN',
      entityType: 'user',
      entityId: user.id,
    });

    return res.json({ token, user });
  });

  router.get('/me', requireAuth, (req, res) => {
    const row = db
      .prepare('SELECT id, name, email, role, created_at FROM users WHERE id = ?')
      .get(req.user.id);
    if (!row) return res.status(404).json({ error: 'User not found.' });
    return res.json({ user: { ...row } });
  });

  return router;
}

module.exports = createAuthRouter;
