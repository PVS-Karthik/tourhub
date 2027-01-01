import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest, FALLBACK_IMG } from '../lib/api';
import SafetyAlertBanner from '../components/SafetyAlertBanner';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const SEASON_SHORTCUTS = [
  { label: 'Winter (Jan)', month: 1 },
  { label: 'Spring (Mar)', month: 3 },
  { label: 'Summer (May)', month: 5 },
  { label: 'Monsoon (Aug)', month: 8 },
  { label: 'Autumn (Oct)', month: 10 },
  { label: 'Festive (Dec)', month: 12 },
];

function SeasonsPage() {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [style, setStyle] = useState('All');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Best Places in India by Month & Season | TourHub Atlas';
  }, []);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/api/seasons/recommend?month=${month}&style=${encodeURIComponent(style)}`)
      .then((res) => setData(res))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [month, style]);

  return (
    <div className="container page-section">
      <section className="hero" style={{ borderRadius: 18, padding: '28px 30px', marginBottom: 22 }}>
        <h1 style={{ margin: '0 0 8px' }}>Best Places in India by Month &amp; Season</h1>
        <p style={{ margin: 0, maxWidth: 740 }}>
          No price packages or sales hype — just an honest month-by-month encyclopedia showing which states, Union Territories,
          and destinations shine right now, which to skip during heavy monsoon or heat, and our candid travel thoughts.
        </p>
      </section>

      <section className="panel" style={{ marginBottom: 22 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {SEASON_SHORTCUTS.map((s) => (
            <button
              key={s.label}
              type="button"
              className={`chip${month === s.month ? ' active' : ''}`}
              onClick={() => setMonth(s.month)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))', gap: 6, marginBottom: 16 }}>
          {MONTHS.map((m, idx) => (
            <button
              key={m}
              type="button"
              className={`btn btn-sm ${month === idx + 1 ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setMonth(idx + 1)}
            >
              {m}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <strong style={{ fontSize: '0.84rem', color: 'var(--ink-soft)' }}>Tourism Type:</strong>
          {(data?.styles || ['All', 'Heritage & Culture', 'Nature & Hills', 'Beaches & Coast', 'Spiritual & Wellness', 'Adventure & Trekking', 'Wildlife & Safari', 'Food & City Life']).map((st) => (
            <button
              key={st}
              type="button"
              className={`chip${style === st ? ' active' : ''}`}
              style={{ fontSize: '0.8rem', padding: '5px 11px' }}
              onClick={() => setStyle(st)}
            >
              {st}
            </button>
          ))}
        </div>
      </section>

      {loading || !data ? (
        <div className="empty-state">Loading seasonal recommendations...</div>
      ) : (
        <>
          <SafetyAlertBanner />

          <div className="thought-box" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>{data.monthName} — {data.season.name} in India</h2>
              <span className="season-pill">{data.idealPlaces.length} ideal destinations</span>
            </div>
            <p style={{ margin: '8px 0 0', lineHeight: 1.65 }}>
              <strong>Our Thought:</strong> {data.season.vibe} For <strong>{data.monthName}</strong>, focus on the top states below
              and pair a flagship city with one quieter nearby town for the best experience.
            </p>
          </div>

          {data.bestStates.length > 0 && (
            <section style={{ marginBottom: 28 }}>
              <h2>Top States &amp; UTs to Visit in {data.monthName}</h2>
              <div className="card-grid">
                {data.bestStates.map((st) => (
                  <div key={st.slug} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                      <h3 style={{ margin: 0 }}>{st.name}</h3>
                      <span className="count-pill">{st.zone}</span>
                    </div>
                    {st.festival && <span className="festival-pill">✨ {st.festival}</span>}
                    <div style={{ fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
                      <strong>Top spots:</strong> {st.topCities.join(' · ')}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                      “{st.sampleThought.slice(0, 150)}{st.sampleThought.length > 150 ? '…' : ''}”
                    </p>
                    <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                      <Link to={`/itineraries?region=${st.slug}&month=${month}&style=${encodeURIComponent(style)}`} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                        View {st.name} Itinerary →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section style={{ marginBottom: 28 }}>
            <h2>Ideal Destinations in {data.monthName} ({data.idealPlaces.length})</h2>
            <div className="card-grid">
              {data.idealPlaces.map((p) => (
                <article key={p.id} className="dest-card">
                  <Link to={`/places/${p.slug}`} className="dest-img-wrap">
                    <img
                      src={p.img || FALLBACK_IMG}
                      alt={`${p.city}, ${p.regionName}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
                    />
                    <span className="badge-cat">{p.category}</span>
                  </Link>
                  <div className="dest-body">
                    <div className="dest-title-row">
                      <Link to={`/places/${p.slug}`}><h3 className="dest-title">{p.city}</h3></Link>
                      <span className="rating-pill">★ {Number(p.rating).toFixed(1)}</span>
                    </div>
                    <div className="dest-meta">{p.regionName} · Best: {p.bestSeason} · Try: {p.foodHighlight}</div>
                    {p.festival && <span className="festival-pill" style={{ alignSelf: 'flex-start' }}>🎉 {p.festival}</span>}
                    <p className="dest-summary">{p.insiderThoughts}</p>
                    <div className="dest-footer">
                      <span className="season-pill">Ideal in {data.monthShort}</span>
                      <Link to={`/places/${p.slug}`} className="btn btn-primary btn-sm">Read Guide →</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {data.featuredItinerary && (
            <section className="panel" style={{ marginBottom: 28, borderLeft: '5px solid var(--accent)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                <div>
                  <h2 style={{ margin: 0 }}>Recommended {data.monthName} Itinerary: {data.featuredItinerary.region.name} ({data.featuredItinerary.days}D / {data.featuredItinerary.nights}N)</h2>
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{data.featuredItinerary.aiAdvisorNote}</p>
                </div>
                <Link
                  to={`/itineraries?region=${data.featuredItinerary.region.slug}&days=4&nights=3&month=${month}&style=${encodeURIComponent(style)}`}
                  className="btn btn-accent btn-sm"
                >
                  Customize Days &amp; Nights →
                </Link>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                {data.featuredItinerary.dayPlans.map((dp) => (
                  <div key={dp.day} style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surface-alt)', fontSize: '0.84rem' }}>
                    <div style={{ fontWeight: 800, color: 'var(--brand)', marginBottom: 4 }}>Day {dp.day} · {dp.city}</div>
                    <div><strong>AM:</strong> {dp.morning}</div>
                    <div style={{ marginTop: 4 }}><strong>PM:</strong> {dp.afternoon}</div>
                    <div style={{ marginTop: 4 }}><strong>🌙:</strong> {dp.overnight}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.avoidPlaces.length > 0 && (
            <section className="panel" style={{ background: '#fff8f6', borderColor: '#f3d2ca' }}>
              <h3 style={{ marginTop: 0, color: '#9a2a1d' }}>Heads Up — Tougher Conditions in {data.monthName}</h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                Heavy monsoon seas, peak afternoon heat, or restricted access usually make these destinations less comfortable in {data.monthName}:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {data.avoidPlaces.map((ap) => (
                  <Link key={ap.id} to={`/places/${ap.slug}`} className="count-pill" style={{ padding: '5px 10px', background: '#fff' }}>
                    {ap.city} ({ap.regionName}) — Best {ap.bestSeason}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default SeasonsPage;
