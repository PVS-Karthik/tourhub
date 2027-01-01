import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../lib/api';

function SafetyAlertBanner({ filterRegion = '' }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      apiRequest('/api/alerts/india')
        .then((res) => { if (active) setData(res); })
        .catch(() => {});
    };
    load();
    const id = window.setInterval(load, 15 * 60 * 1000);
    return () => { active = false; window.clearInterval(id); };
  }, []);

  if (!data) return null;

  const matching = filterRegion
    ? (data.alerts || []).filter((a) => (a.regionName || '').toLowerCase() === filterRegion.toLowerCase())
    : (data.alerts || []);

  if (matching.length === 0) {
    return (
      <div className="safety-strip safety-ok" role="status">
        <div>
          <strong>✅ Live Safety Check ({filterRegion || 'All India'}):</strong> No active severe weather or seismic travel advisories detected right now.
          <span style={{ opacity: 0.8 }}> · Monitored via Open-Meteo &amp; USGS</span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: '0.78rem' }}>
          {(data.officialLinks || []).map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 600 }}>
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="safety-strip safety-warn" role="alert">
      <div style={{ width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          <strong>⚠️ Active Natural Calamity / Severe Weather Travel Advisory ({matching.length})</strong>
          <span style={{ fontSize: '0.76rem', opacity: 0.85 }}>
            Checked {String(data.checkedAt || '').slice(11, 16)} UTC · Official links: NDMA / IMD
          </span>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {matching.slice(0, 4).map((a) => (
            <div key={a.id} className="safety-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                <span>
                  <span className={`sev-pill sev-${String(a.severity).toLowerCase()}`}>{a.severity}</span>{' '}
                  <strong>{a.title}</strong>
                </span>
                {a.slug && (
                  <Link to={`/places/${a.slug}`} style={{ fontSize: '0.78rem', fontWeight: 700, textDecoration: 'underline' }}>
                    View {a.city} →
                  </Link>
                )}
              </div>
              <div style={{ fontSize: '0.82rem', marginTop: 4 }}>
                {a.detail} <strong>Advice:</strong> {a.recommendation} <strong>Caution period:</strong> {a.cautionPeriod}.
              </div>
              <div style={{ fontSize: '0.74rem', marginTop: 2, opacity: 0.8 }}>
                Source: <a href={a.sourceUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{a.source}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SafetyAlertBanner;
