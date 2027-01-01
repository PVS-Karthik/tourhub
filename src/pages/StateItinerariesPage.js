import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest, FALLBACK_IMG } from '../lib/api';
import SafetyAlertBanner from '../components/SafetyAlertBanner';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STYLES = [
  'All',
  'Heritage & Culture',
  'Nature & Hills',
  'Beaches & Coast',
  'Spiritual & Wellness',
  'Adventure & Trekking',
  'Wildlife & Safari',
  'Food & City Life',
  'Family Friendly',
  'Couples & Scenic',
  'Solo & Backpacker',
];

function StateItinerariesPage({ notify }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [regions, setRegions] = useState([]);
  const [regionSlug, setRegionSlug] = useState(searchParams.get('region') || 'rajasthan');
  const [days, setDays] = useState(Number(searchParams.get('days')) || 4);
  const [nights, setNights] = useState(Number(searchParams.get('nights')) || Math.max(0, (Number(searchParams.get('days')) || 4) - 1));
  const [month, setMonth] = useState(Number(searchParams.get('month')) || new Date().getMonth() + 1);
  const [style, setStyle] = useState(searchParams.get('style') || 'All');
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'State & UT Day-by-Day Itineraries | TourHub Atlas';
    apiRequest('/api/regions')
      .then((res) => setRegions(res.regions || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setSearchParams({ region: regionSlug, days: String(days), nights: String(nights), month: String(month), style }, { replace: true });
    apiRequest(`/api/state-itinerary?region=${encodeURIComponent(regionSlug)}&days=${days}&nights=${nights}&month=${month}&style=${encodeURIComponent(style)}`)
      .then((res) => setPlan(res))
      .catch(() => setPlan(null))
      .finally(() => setLoading(false));
  }, [regionSlug, days, nights, month, style, setSearchParams]);

  const states = regions.filter((r) => r.type === 'State');
  const uts = regions.filter((r) => r.type === 'Union Territory');

  const handleCopy = async () => {
    if (!plan) return;
    const text = [
      `${plan.region.name} — ${plan.days}-Day ${plan.style === 'All' ? 'Classic' : plan.style} Itinerary (${plan.monthName})`,
      plan.verdict,
      '',
      ...plan.dayPlans.map((d) => `Day ${d.day}: ${d.city} — ${d.title}\n  Morning: ${d.morning}\n  Afternoon: ${d.afternoon}\n  Evening: ${d.evening}\n  Food pick: ${d.foodPick}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      notify?.('Itinerary copied to clipboard!');
    } catch {
      notify?.('Could not copy automatically — use Print / Save PDF.');
    }
  };

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
        <div>
          <h1 style={{ margin: 0 }}>State &amp; UT Day-by-Day Itinerary Guide</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>
            Pick any of India’s 28 States or 8 Union Territories, your trip length, travel month, and tourism vibe — zero price packages.
          </p>
        </div>
        <div className="no-print" style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>Copy Plan</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>Print / Save PDF</button>
        </div>
      </div>

      <section className="panel no-print" style={{ marginBottom: 22 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="it-region">State or Union Territory</label>
            <select id="it-region" className="select" value={regionSlug} onChange={(e) => setRegionSlug(e.target.value)}>
              <optgroup label={`States (${states.length})`}>
                {states.map((r) => <option key={r.id} value={r.slug}>{r.name}</option>)}
              </optgroup>
              <optgroup label={`Union Territories (${uts.length})`}>
                {uts.map((r) => <option key={r.id} value={r.slug}>{r.name}</option>)}
              </optgroup>
            </select>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="it-days">Days</label>
            <select
              id="it-days"
              className="select"
              value={days}
              onChange={(e) => {
                const d = Number(e.target.value);
                setDays(d);
                setNights(Math.max(0, d - 1));
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10].map((d) => <option key={d} value={d}>{d} Day{d > 1 ? 's' : ''}</option>)}
            </select>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="it-nights">Nights</label>
            <select id="it-nights" className="select" value={nights} onChange={(e) => setNights(Number(e.target.value))}>
              {Array.from({ length: days + 1 }, (_, i) => i).map((n) => (
                <option key={n} value={n}>{n} Night{n === 1 ? '' : 's'}</option>
              ))}
            </select>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="it-month">Travel Month</label>
            <select id="it-month" className="select" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
              {MONTHS.map((m, idx) => <option key={m} value={idx + 1}>{m}</option>)}
            </select>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="it-style">Tourism Style</label>
            <select id="it-style" className="select" value={style} onChange={(e) => setStyle(e.target.value)}>
              {STYLES.map((s) => <option key={s} value={s}>{s === 'All' ? 'Balanced Classic' : s}</option>)}
            </select>
          </div>
        </div>
      </section>

      {loading || !plan ? (
        <div className="empty-state">Building itinerary guide...</div>
      ) : (
        <div className="detail-grid">
          <div style={{ display: 'grid', gap: 18 }}>
            <SafetyAlertBanner filterRegion={plan.region.name} />

            <div className="thought-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>{plan.region.name} · {plan.days}D / {plan.nights}N {plan.style === 'All' ? 'Classic' : plan.style} Guide</h2>
                <span className="season-pill">{plan.region.zone} India · Best {plan.region.bestSeason}</span>
              </div>
              <p style={{ margin: '8px 0 6px', fontWeight: 600 }}>{plan.verdict}</p>
              <p style={{ margin: '0 0 6px', fontSize: '0.9rem', color: 'var(--brand-dark)' }}>
                <strong>🤖 {plan.aiAdvisorNote}</strong>
              </p>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                <strong>Pacing Thought:</strong> {plan.paceNote}
              </p>
            </div>

            {plan.dayPlans.map((d) => (
              <article key={d.day} className="panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="day-badge">Day {d.day}</span>
                    <div>
                      <h3 style={{ margin: 0 }}>{d.title}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                        Base: {d.slug ? <Link to={`/places/${d.slug}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{d.city}</Link> : d.city} · {d.category}
                      </div>
                    </div>
                  </div>
                  <span className="season-pill">{d.monthLabel} in {plan.monthName.slice(0, 3)}</span>
                </div>

                <div className="day-timeline">
                  <div><strong>🌅 Morning:</strong> {d.morning}</div>
                  <div><strong>☀️ Afternoon:</strong> {d.afternoon}</div>
                  <div><strong>🌇 Evening:</strong> {d.evening}</div>
                  <div><strong>🍽️ Try Today:</strong> {d.foodPick}</div>
                  {d.overnight && <div><strong>🌙 Overnight:</strong> {d.overnight}</div>}
                </div>

                <p style={{ margin: '12px 0 0', padding: '10px 12px', borderRadius: 10, background: 'var(--surface-alt)', fontSize: '0.84rem', color: 'var(--ink-soft)' }}>
                  <strong>💡 Local Thought:</strong> {d.tip}
                </p>
              </article>
            ))}
          </div>

          <aside style={{ display: 'grid', gap: 16 }}>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>About {plan.region.name}</h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>{plan.region.description}</p>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                <strong>Capital:</strong> {plan.region.capital || '—'}<br />
                <strong>Type:</strong> {plan.region.type}<br />
                <strong>Culture:</strong> {plan.culture}
              </p>
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>How to Reach</h3>
              <div style={{ display: 'grid', gap: 8, fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                <div><strong>✈️ Air:</strong> {plan.howToReach.air}</div>
                <div><strong>🚆 Rail:</strong> {plan.howToReach.rail}</div>
                <div><strong>🛣️ Road:</strong> {plan.howToReach.road}</div>
              </div>
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Must-Try Regional Food</h3>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                {plan.foodList.map((f) => <li key={f} style={{ marginBottom: 4 }}>{f}</li>)}
              </ul>
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Respect &amp; Etiquette</h3>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-soft)', lineHeight: 1.6 }}>{plan.etiquette}</p>
            </div>

            {plan.featuredPlaces.length > 0 && (
              <div className="panel">
                <h3 style={{ marginTop: 0 }}>Places Featured</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {plan.featuredPlaces.map((fp) => (
                    <Link key={fp.id} to={`/places/${fp.slug}`} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <img src={fp.img || FALLBACK_IMG} alt={fp.city} referrerPolicy="no-referrer" style={{ width: 52, height: 42, objectFit: 'cover', borderRadius: 8 }} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{fp.city}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{fp.category} · Best {fp.bestSeason}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default StateItinerariesPage;
