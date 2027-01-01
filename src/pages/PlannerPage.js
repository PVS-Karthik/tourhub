import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest, downloadAuthorizedCsv, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';

function PlannerPage({ notify }) {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newTitle, setNewTitle] = useState('');
  const [newTravelers, setNewTravelers] = useState(2);
  const [newTier, setNewTier] = useState('standard');

  // Smart 1-Click Generator state
  const [genZone, setGenZone] = useState('All Zones');
  const [genCategory, setGenCategory] = useState('All');
  const [genDays, setGenDays] = useState(6);
  const [genBudget, setGenBudget] = useState('');
  const [generating, setGenerating] = useState(false);

  // Inline note editing
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  useEffect(() => {
    document.title = 'Trip Planner & Smart Generator | TourHub';
  }, []);

  const loadTrips = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await apiRequest('/api/itineraries');
      const list = res.itineraries || [];
      setTrips(list);
      if (list.length > 0 && (!activeId || !list.some((t) => t.id === activeId))) {
        setActiveId(list[0].id);
      }
    } catch (err) {
      notify(err.message);
    } finally {
      setLoading(false);
    }
  }, [user, activeId, notify]);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  const activeTrip = trips.find((t) => t.id === activeId) || null;

  const replaceTrip = (updated) => {
    setTrips((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const res = await apiRequest('/api/itineraries', {
        method: 'POST',
        body: { title: newTitle.trim(), travelers: newTravelers, budgetTier: newTier },
      });
      setTrips((prev) => [res.itinerary, ...prev]);
      setActiveId(res.itinerary.id);
      setNewTitle('');
      notify('Trip created!');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleGenerateTrip = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const res = await apiRequest('/api/itineraries/generate', {
        method: 'POST',
        body: {
          zone: genZone,
          category: genCategory,
          days: Number(genDays),
          travelers: Number(newTravelers),
          budgetTier: newTier,
          maxDailyBudget: genBudget ? Number(genBudget) : undefined,
        },
      });
      setTrips((prev) => [res.itinerary, ...prev]);
      setActiveId(res.itinerary.id);
      notify(`Generated "${res.itinerary.title}"!`);
    } catch (err) {
      notify(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleShareTrip = async () => {
    if (!activeTrip) return;
    try {
      const res = await apiRequest(`/api/itineraries/${activeTrip.id}/share`, { method: 'POST' });
      const url = `${window.location.origin}${res.sharePath}`;
      replaceTrip({ ...activeTrip, shareToken: res.shareToken });
      try {
        await navigator.clipboard.writeText(url);
        notify('Read-only share link copied!');
      } catch {
        notify(`Share URL: ${url}`);
      }
    } catch (err) {
      notify(err.message);
    }
  };

  const handleUpdateTrip = async (patch) => {
    if (!activeTrip) return;
    try {
      const res = await apiRequest(`/api/itineraries/${activeTrip.id}`, {
        method: 'PATCH',
        body: patch,
      });
      replaceTrip(res.itinerary);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    try {
      await apiRequest(`/api/itineraries/${tripId}`, { method: 'DELETE' });
      const remaining = trips.filter((t) => t.id !== tripId);
      setTrips(remaining);
      setActiveId(remaining[0]?.id || null);
      notify('Trip deleted.');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleUpdateItem = async (itemId, patch) => {
    try {
      const res = await apiRequest(`/api/itineraries/${activeTrip.id}/items/${itemId}`, {
        method: 'PATCH',
        body: patch,
      });
      replaceTrip(res.itinerary);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleSaveNote = async (itemId) => {
    await handleUpdateItem(itemId, { note: noteDraft });
    setEditingNoteId(null);
    notify('Stop note saved.');
  };

  const handleRemoveItem = async (itemId) => {
    try {
      const res = await apiRequest(`/api/itineraries/${activeTrip.id}/items/${itemId}`, {
        method: 'DELETE',
      });
      replaceTrip(res.itinerary);
      notify('Stop removed.');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleExportCsv = async () => {
    try {
      await downloadAuthorizedCsv(`/api/itineraries/${activeTrip.id}/export.csv`, `tourhub-trip-${activeTrip.id}.csv`);
      notify('Trip CSV exported!');
    } catch (err) {
      notify(err.message);
    }
  };

  if (!user) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Smart Multi-Day Trip Planner</h2>
          <p>Sign in (or use the one-click Demo Traveler account) to auto-generate itineraries, estimate budgets, share read-only links, and export CSV/PDF plans.</p>
          <Link to="/login" className="btn btn-primary">
            Sign in to Plan Trips
          </Link>
        </div>
      </div>
    );
  }

  const budgetRows = activeTrip
    ? [
        ['Stay', activeTrip.budget.breakdown.stay],
        ['Food & Dining', activeTrip.budget.breakdown.food],
        ['Transport', activeTrip.budget.breakdown.transport],
        ['Attractions', activeTrip.budget.breakdown.attractions],
        ['10% Buffer', activeTrip.budget.breakdown.contingency],
      ]
    : [];
  const maxCost = Math.max(1, ...budgetRows.map((r) => r[1]));

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>Trip Planner, Smart Generator &amp; Budget Engine</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>
            Synced to SQLite with server-computed INR breakdowns, shareable links &amp; 1-click itinerary generation.
          </p>
        </div>
        <Link to="/" className="btn btn-outline btn-sm no-print">
          + Browse More Destinations
        </Link>
      </div>

      {/* Smart 1-Click Generator */}
      <section className="panel no-print" style={{ marginBottom: 20, background: 'linear-gradient(120deg, #eef6fc, #fff8ee)' }}>
        <form onSubmit={handleGenerateTrip} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'end' }}>
          <div style={{ flex: '1 1 180px' }}>
            <strong style={{ display: 'block', marginBottom: 4 }}>✨ Smart 1-Click Trip Generator</strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>Pick preferences to build a full plan instantly.</span>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: 4 }}>Zone</label>
            <select className="select" value={genZone} onChange={(e) => setGenZone(e.target.value)}>
              {['All Zones', 'North', 'South', 'East', 'West', 'Central', 'Northeast', 'Islands'].map((z) => <option key={z}>{z}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: 4 }}>Vibe</label>
            <select className="select" value={genCategory} onChange={(e) => setGenCategory(e.target.value)}>
              {['All', 'Heritage', 'Beach', 'Nature', 'Hill Station', 'Spiritual', 'Adventure', 'Wildlife', 'City'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: 4 }}>Days</label>
            <select className="select" value={genDays} onChange={(e) => setGenDays(Number(e.target.value))}>
              {[3, 4, 5, 6, 7, 8, 10, 14].map((d) => <option key={d} value={d}>{d} days</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, marginBottom: 4 }}>Max ₹/day</label>
            <select className="select" value={genBudget} onChange={(e) => setGenBudget(e.target.value)}>
              <option value="">Any</option>
              <option value="2600">₹2,600</option>
              <option value="3500">₹3,500</option>
              <option value="4500">₹4,500</option>
            </select>
          </div>
          <button type="submit" className="btn btn-accent" disabled={generating}>
            {generating ? 'Generating...' : 'Generate Plan'}
          </button>
        </form>
      </section>

      <div className="two-col" style={{ gridTemplateColumns: 'minmax(260px, 320px) minmax(0, 1fr)' }}>
        <aside className="panel no-print">
          <h2 style={{ marginTop: 0, fontSize: '1.05rem' }}>Your Trips</h2>
          <form onSubmit={handleCreateTrip} style={{ marginBottom: 18, paddingBottom: 16, borderBottom: '1px solid var(--line)' }}>
            <div className="field">
              <label htmlFor="new-trip-title">Custom trip name</label>
              <input
                id="new-trip-title"
                className="input"
                placeholder="e.g., Kerala Backwaters"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
              <input
                type="number"
                className="input"
                min={1}
                max={20}
                value={newTravelers}
                onChange={(e) => setNewTravelers(Number(e.target.value))}
                aria-label="Travelers"
              />
              <select className="select" value={newTier} onChange={(e) => setNewTier(e.target.value)} aria-label="Budget tier">
                <option value="budget">Budget</option>
                <option value="standard">Standard</option>
                <option value="comfort">Comfort</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
              Create Empty Trip
            </button>
          </form>

          {loading ? (
            <p style={{ color: 'var(--ink-muted)' }}>Loading trips...</p>
          ) : trips.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.88rem' }}>No trips yet. Create or generate one!</p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {trips.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`region-btn${t.id === activeId ? ' active' : ''}`}
                  style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3, padding: 12 }}
                  onClick={() => setActiveId(t.id)}
                >
                  <strong>{t.title}</strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                    {t.items.length} stop{t.items.length === 1 ? '' : 's'} · {t.budget.totalDays} days · {formatINR(t.budget.total)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="panel">
          {!activeTrip ? (
            <div className="empty-state">Select or generate a trip to get started.</div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
                <div>
                  <h2 style={{ margin: 0 }}>{activeTrip.title}</h2>
                  <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)', fontSize: '0.88rem' }}>
                    {activeTrip.items.length} destinations · {activeTrip.budget.totalDays} days
                    {activeTrip.shareToken && (
                      <> · <Link to={`/trips/shared/${activeTrip.shareToken}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>Open public link</Link></>
                    )}
                  </p>
                </div>
                <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={handleShareTrip}>
                    Share Link
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={handleExportCsv}>
                    Export CSV
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
                    Print / PDF
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteTrip(activeTrip.id)}>
                    Delete Trip
                  </button>
                </div>
              </div>

              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-label">Total Estimate</div>
                  <div className="kpi-value" style={{ color: 'var(--brand)' }}>{formatINR(activeTrip.budget.total)}</div>
                  <div className="kpi-sub">{formatINR(activeTrip.budget.perPerson)} / person</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Travelers</div>
                  <select
                    className="select"
                    value={activeTrip.travelers}
                    onChange={(e) => handleUpdateTrip({ travelers: Number(e.target.value) })}
                    style={{ marginTop: 8, width: '100%' }}
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>{n} traveler{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Budget Tier</div>
                  <select
                    className="select"
                    value={activeTrip.budgetTier}
                    onChange={(e) => handleUpdateTrip({ budgetTier: e.target.value })}
                    style={{ marginTop: 8, width: '100%' }}
                  >
                    <option value="budget">Budget (0.72×)</option>
                    <option value="standard">Standard (1.0×)</option>
                    <option value="comfort">Comfort (1.45×)</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 22, padding: 16, background: 'var(--surface-alt)', borderRadius: 12, border: '1px solid var(--line)' }}>
                <h3 style={{ margin: '0 0 12px', fontSize: '0.96rem' }}>Budget Breakdown</h3>
                {budgetRows.map(([label, value]) => (
                  <div className="bar-row" key={label}>
                    <span>{label}</span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${Math.round((value / maxCost) * 100)}%` }} />
                    </div>
                    <strong style={{ textAlign: 'right' }}>{formatINR(value)}</strong>
                  </div>
                ))}
              </div>

              <h3 style={{ marginBottom: 10 }}>Itinerary Stops</h3>
              {activeTrip.items.length === 0 ? (
                <div className="empty-state">
                  <p>No destinations added yet. Click “+ Trip” on any destination in Explore or use the Smart Generator above.</p>
                  <Link to="/" className="btn btn-primary btn-sm">Explore India</Link>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  {activeTrip.items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        border: '1px solid var(--line)',
                        borderRadius: 12,
                        padding: 14,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                        alignItems: 'flex-start',
                        background: item.visited ? 'var(--success-soft)' : '#fff',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 220 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <input
                            type="checkbox"
                            checked={item.visited}
                            onChange={(e) => handleUpdateItem(item.id, { visited: e.target.checked })}
                            aria-label={`Mark ${item.city} visited`}
                          />
                          <Link to={`/places/${item.slug}`} style={{ fontWeight: 700, fontSize: '1rem' }}>
                            {item.city}
                          </Link>
                          <span className="count-pill">{item.regionName}</span>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                          Start Day {item.dayNumber} · {formatINR(item.avgDailyCostInr)}/day · Best: {item.bestSeason}
                        </div>

                        {editingNoteId === item.id ? (
                          <div className="no-print" style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                            <input
                              className="input"
                              style={{ flex: 1 }}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Add hotel, train or timing note..."
                            />
                            <button type="button" className="btn btn-primary btn-sm" onClick={() => handleSaveNote(item.id)}>Save</button>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingNoteId(null)}>Cancel</button>
                          </div>
                        ) : (
                          <div style={{ fontSize: '0.85rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                            {item.note ? `Note: ${item.note}` : 'No note yet.'}{' '}
                            <button
                              type="button"
                              className="no-print"
                              style={{ border: 'none', background: 'none', color: 'var(--brand)', fontWeight: 600, cursor: 'pointer', padding: 0, fontSize: '0.82rem' }}
                              onClick={() => {
                                setEditingNoteId(item.id);
                                setNoteDraft(item.note || '');
                              }}
                            >
                              Edit note
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <input
                          type="number"
                          min={1}
                          max={30}
                          className="input"
                          style={{ width: 64 }}
                          value={item.dayNumber}
                          onChange={(e) => handleUpdateItem(item.id, { dayNumber: Math.max(1, Number(e.target.value) || 1) })}
                          aria-label={`Start day for ${item.city}`}
                          title="Start Day"
                        />
                        <select
                          className="select"
                          aria-label={`Days in ${item.city}`}
                          value={item.daysAllocated}
                          onChange={(e) => handleUpdateItem(item.id, { daysAllocated: Number(e.target.value) })}
                        >
                          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                            <option key={d} value={d}>{d} day{d > 1 ? 's' : ''}</option>
                          ))}
                        </select>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemoveItem(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default PlannerPage;
