import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest, downloadAuthorizedCsv, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';

function AdminPage({ notify }) {
  const { user } = useAuth();
  const [tab, setTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [regions, setRegions] = useState([]);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  // CMS create form
  const [form, setForm] = useState({
    regionId: '',
    city: '',
    category: 'Nature',
    avgDailyCostInr: 2800,
    recommendedDays: 2,
    bestSeason: 'Oct–Mar',
    img: '',
    summary: '',
  });

  useEffect(() => {
    document.title = 'Executive Analytics & CMS | TourHub';
  }, []);

  const loadAll = useCallback(async () => {
    if (!user || user.role !== 'admin') {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [aRes, lRes, rRes, pRes] = await Promise.all([
        apiRequest('/api/admin/analytics'),
        apiRequest('/api/admin/audit-logs?limit=50'),
        apiRequest('/api/regions'),
        apiRequest('/api/places?limit=60&track=0&sort=name'),
      ]);
      setAnalytics(aRes);
      setAuditLogs(lRes.logs || []);
      setRegions(rRes.regions || []);
      setPlaces(pRes.items || []);
      if (!form.regionId && rRes.regions?.length) {
        setForm((prev) => ({ ...prev, regionId: String(rRes.regions[0].id) }));
      }
    } catch (err) {
      notify(err.message);
    } finally {
      setLoading(false);
    }
  }, [user, notify]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleExportAnalytics = async () => {
    try {
      await downloadAuthorizedCsv('/api/admin/analytics/export.csv', 'tourhub-analytics-report.csv');
      notify('Analytics CSV exported for Excel / Power BI!');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleCreatePlace = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/places', {
        method: 'POST',
        body: {
          ...form,
          regionId: Number(form.regionId),
          avgDailyCostInr: Number(form.avgDailyCostInr),
          recommendedDays: Number(form.recommendedDays),
        },
      });
      setForm((prev) => ({ ...prev, city: '', img: '', summary: '' }));
      notify('Destination published to catalog & sitemap.xml!');
      loadAll();
    } catch (err) {
      notify(err.message);
    }
  };

  const handleDeletePlace = async (id, city) => {
    try {
      await apiRequest(`/api/admin/places/${id}`, { method: 'DELETE' });
      notify(`Deleted ${city}.`);
      loadAll();
    } catch (err) {
      notify(err.message);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Admin Access Required</h2>
          <p>Sign in with the Demo Admin account on the Login page to inspect live analytics, UTM attribution, CMS, and audit logs.</p>
          <Link to="/login" className="btn btn-primary">Sign in as Admin</Link>
        </div>
      </div>
    );
  }

  const maxCatViews = Math.max(1, ...(analytics?.categoryBreakdown?.map((c) => c.views) || [1]));
  const maxZoneViews = Math.max(1, ...(analytics?.zoneBreakdown?.map((z) => z.views) || [1]));

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0 }}>Executive Analytics, CMS &amp; Governance</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>
            Real-time SQLite product telemetry, UTM marketing attribution, SEO content gaps &amp; audit trail.
          </p>
        </div>
        <button type="button" className="btn btn-accent btn-sm" onClick={handleExportAnalytics}>
          Export CSV Report
        </button>
      </div>

      <div className="tab-row">
        <button type="button" className={`tab-btn${tab === 'analytics' ? ' active' : ''}`} onClick={() => setTab('analytics')}>
          Analytics &amp; Attribution
        </button>
        <button type="button" className={`tab-btn${tab === 'cms' ? ' active' : ''}`} onClick={() => setTab('cms')}>
          Destination CMS ({places.length})
        </button>
        <button type="button" className={`tab-btn${tab === 'audit' ? ' active' : ''}`} onClick={() => setTab('audit')}>
          Audit Log ({auditLogs.length})
        </button>
      </div>

      {loading || !analytics ? (
        <div className="empty-state">Loading dashboard metrics...</div>
      ) : tab === 'analytics' ? (
        <>
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">Total Place Views</div>
              <div className="kpi-value">{analytics.kpis.totalPlaceViews.toLocaleString('en-IN')}</div>
              <div className="kpi-sub">{analytics.kpis.totalPlaces} live pages</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Searches</div>
              <div className="kpi-value">{analytics.kpis.totalSearches}</div>
              <div className="kpi-sub">{analytics.kpis.zeroResultRate}% zero-result rate</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Trips Created</div>
              <div className="kpi-value">{analytics.kpis.totalItineraries}</div>
              <div className="kpi-sub">{analytics.kpis.totalBookmarks} wishlist saves</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Avg Rating</div>
              <div className="kpi-value">★ {analytics.kpis.avgRating}</div>
              <div className="kpi-sub">{analytics.kpis.totalReviews} verified reviews</div>
            </div>
          </div>

          <div className="two-col" style={{ marginBottom: 20 }}>
            <section className="panel">
              <h3 style={{ marginTop: 0 }}>Views by Category</h3>
              {analytics.categoryBreakdown.map((c) => (
                <div className="bar-row" key={c.category}>
                  <span>{c.category}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${Math.round((c.views / maxCatViews) * 100)}%` }} />
                  </div>
                  <strong style={{ textAlign: 'right' }}>{c.views}</strong>
                </div>
              ))}
            </section>

            <section className="panel">
              <h3 style={{ marginTop: 0 }}>Views by Region Zone</h3>
              {analytics.zoneBreakdown.map((z) => (
                <div className="bar-row" key={z.zone}>
                  <span>{z.zone}</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${Math.round((z.views / maxZoneViews) * 100)}%` }} />
                  </div>
                  <strong style={{ textAlign: 'right' }}>{z.views}</strong>
                </div>
              ))}
            </section>
          </div>

          <div className="two-col" style={{ marginBottom: 20 }}>
            <section className="panel">
              <h3 style={{ marginTop: 0 }}>Zero-Result Search Content Gaps</h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                High-intent queries returning 0 results — guides editorial &amp; SEO expansion.
              </p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Query</th><th>Searches</th><th>Last Seen</th></tr></thead>
                  <tbody>
                    {analytics.contentGaps.map((g) => (
                      <tr key={g.query}>
                        <td><strong>{g.query}</strong></td>
                        <td>{g.searches}</td>
                        <td>{String(g.lastSearched).slice(0, 10)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="panel">
              <h3 style={{ marginTop: 0 }}>UTM Campaign Attribution</h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                Marketing channel performance driving destination views &amp; trip conversions.
              </p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Source / Medium</th><th>Campaign</th><th>Views</th><th>Saves</th><th>Trips</th></tr></thead>
                  <tbody>
                    {analytics.utmAttribution.map((u, i) => (
                      <tr key={i}>
                        <td>{u.source} / {u.medium}</td>
                        <td>{u.campaign}</td>
                        <td>{u.placeViews}</td>
                        <td>{u.saves}</td>
                        <td>{u.tripAdds}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <section className="panel">
            <h3 style={{ marginTop: 0 }}>Top Performing Destinations</h3>
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>City</th><th>Region</th><th>Category</th><th>Views</th><th>Daily Cost</th><th>Rating</th></tr></thead>
                <tbody>
                  {analytics.topPlaces.map((p) => (
                    <tr key={p.id}>
                      <td><Link to={`/places/${p.slug}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>{p.city}</Link></td>
                      <td>{p.regionName}</td>
                      <td>{p.category}</td>
                      <td>{p.views}</td>
                      <td>{formatINR(p.dailyCost)}</td>
                      <td>★ {Number(p.rating).toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : tab === 'cms' ? (
        <div className="two-col" style={{ gridTemplateColumns: 'minmax(280px, 380px) minmax(0, 1fr)' }}>
          <section className="panel">
            <h3 style={{ marginTop: 0 }}>Add New Destination</h3>
            <form onSubmit={handleCreatePlace}>
              <div className="field">
                <label>State / Union Territory</label>
                <select className="select" value={form.regionId} onChange={(e) => setForm({ ...form, regionId: e.target.value })}>
                  {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label>City / Destination</label>
                <input className="input" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g., Gokarna" />
              </div>
              <div className="two-col" style={{ gap: 8 }}>
                <div className="field">
                  <label>Category</label>
                  <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {['Beach', 'Heritage', 'Nature', 'Hill Station', 'Spiritual', 'Adventure', 'Wildlife', 'City'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label>Daily Cost (INR)</label>
                  <input className="input" type="number" min={500} value={form.avgDailyCostInr} onChange={(e) => setForm({ ...form, avgDailyCostInr: e.target.value })} />
                </div>
              </div>
              <div className="two-col" style={{ gap: 8 }}>
                <div className="field">
                  <label>Ideal Days</label>
                  <input className="input" type="number" min={1} max={14} value={form.recommendedDays} onChange={(e) => setForm({ ...form, recommendedDays: e.target.value })} />
                </div>
                <div className="field">
                  <label>Best Season</label>
                  <input className="input" value={form.bestSeason} onChange={(e) => setForm({ ...form, bestSeason: e.target.value })} />
                </div>
              </div>
              <div className="field">
                <label>Image URL (https)</label>
                <input className="input" value={form.img} onChange={(e) => setForm({ ...form, img: e.target.value })} placeholder="https://images.pexels.com/..." />
              </div>
              <div className="field">
                <label>SEO Summary</label>
                <textarea className="textarea" rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Short overview shown on cards and search results..." />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Publish Destination</button>
            </form>
          </section>

          <section className="panel">
            <h3 style={{ marginTop: 0 }}>Published Catalog</h3>
            <div className="table-wrap" style={{ maxHeight: 540, overflowY: 'auto' }}>
              <table className="data-table">
                <thead><tr><th>City</th><th>Region</th><th>Category</th><th>Budget</th><th>Action</th></tr></thead>
                <tbody>
                  {places.map((p) => (
                    <tr key={p.id}>
                      <td><Link to={`/places/${p.slug}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{p.city}</Link></td>
                      <td>{p.regionName}</td>
                      <td>{p.category}</td>
                      <td>{formatINR(p.avgDailyCostInr)}</td>
                      <td>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeletePlace(p.id, p.city)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : (
        <section className="panel">
          <h3 style={{ marginTop: 0 }}>Immutable Governance Audit Trail</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Timestamp</th><th>Actor</th><th>Role</th><th>Action</th><th>Entity</th></tr></thead>
              <tbody>
                {auditLogs.map((l) => (
                  <tr key={l.id}>
                    <td>{String(l.createdAt).replace('T', ' ').slice(0, 19)}</td>
                    <td>{l.actorEmail}</td>
                    <td><span className="count-pill">{l.actorRole}</span></td>
                    <td><strong>{l.action}</strong></td>
                    <td>{l.entityType} {l.entityId ? `#${l.entityId}` : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

export default AdminPage;
