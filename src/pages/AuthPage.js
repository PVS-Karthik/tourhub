import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AuthPage({ notify }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Sign in | TourHub';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user =
        mode === 'login'
          ? await login(email.trim(), password)
          : await register(name.trim(), email.trim(), password);
      notify(`Welcome, ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const quickFill = (demoEmail, demoPass) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <span className="role-badge" style={{ width: 'fit-content' }}>TourHub v2.0</span>
        <h1 style={{ margin: 0, fontSize: '2.35rem', lineHeight: 1.15 }}>
          India’s Full-Stack Travel Discovery &amp; Analytics Platform
        </h1>
        <p style={{ margin: 0, color: 'rgba(255,255,255,0.88)', fontSize: '1.02rem', maxWidth: 460 }}>
          Secured with scrypt salted hashing, HS256 JWT authentication, role-based access control (Traveler / Admin),
          SQLite persistence, multi-day trip budgeting, and executive UTM attribution analytics.
        </p>
      </div>

      <div className="auth-form-pane">
        <div className="auth-card">
          <h2 style={{ margin: '0 0 6px' }}>{mode === 'login' ? 'Sign in to TourHub' : 'Create Traveler Account'}</h2>
          <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
            {mode === 'login' ? 'Use a quick demo account or your credentials.' : 'Save wishlists, plan multi-day trips & post reviews.'}
          </p>

          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ flex: 1 }}
              onClick={() => quickFill('demo@tourhub.in', 'Travel@2027')}
            >
              Demo Traveler
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ flex: 1 }}
              onClick={() => quickFill('admin@tourhub.in', 'Admin@2027')}
            >
              Demo Admin
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="field">
                <label htmlFor="auth-name">Full name</label>
                <input
                  id="auth-name"
                  className="input"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
            )}
            <div className="field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                className="input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="field">
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                className="input"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p style={{ margin: '16px 0 0', textAlign: 'center', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
            {mode === 'login' ? (
              <>
                New here?{' '}
                <button
                  type="button"
                  style={{ border: 'none', background: 'none', color: 'var(--brand)', fontWeight: 700, cursor: 'pointer' }}
                  onClick={() => { setMode('register'); setError(''); }}
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  style={{ border: 'none', background: 'none', color: 'var(--brand)', fontWeight: 700, cursor: 'pointer' }}
                  onClick={() => { setMode('login'); setError(''); }}
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
