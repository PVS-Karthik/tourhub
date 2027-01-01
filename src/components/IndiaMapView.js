import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatINR } from '../lib/api';

const CATEGORY_COLORS = {
  Heritage: '#b45309',
  Beach: '#0284c7',
  Nature: '#15803d',
  'Hill Station': '#4f46e5',
  Spiritual: '#c026d3',
  Adventure: '#dc2626',
  Wildlife: '#0f766e',
  City: '#0f2942',
};

// Simplified accurate India geographic bounds
const MIN_LAT = 6.5;
const MAX_LAT = 37.2;
const MIN_LNG = 67.5;
const MAX_LNG = 98.0;
const WIDTH = 680;
const HEIGHT = 720;

function project(lat, lng) {
  const x = ((lng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * (WIDTH - 80) + 40;
  const y = ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (HEIGHT - 80) + 40;
  return { x, y };
}

// Stylized India silhouette polygon (lon/lat waypoints for visual orientation)
const INDIA_OUTLINE = [
  [35.5, 74.5], [36.9, 75.5], [34.5, 78.9], [32.3, 78.8], [30.2, 80.5],
  [28.5, 81.2], [27.3, 84.5], [27.2, 88.0], [28.0, 91.5], [29.2, 95.8],
  [27.8, 97.3], [25.6, 95.0], [23.8, 93.4], [22.0, 92.8], [23.0, 91.3],
  [24.9, 91.9], [25.2, 89.8], [22.0, 89.0], [21.6, 87.5], [19.8, 85.8],
  [17.6, 83.2], [15.5, 80.2], [13.1, 80.3], [10.0, 79.3], [8.1, 77.5],
  [9.9, 76.2], [12.9, 74.8], [15.5, 73.7], [19.0, 72.8], [21.0, 72.5],
  [20.7, 70.9], [22.5, 69.0], [23.8, 68.5], [24.6, 70.9], [27.0, 69.8],
  [29.8, 73.0], [32.0, 74.6], [34.2, 74.0],
]
  .map(([lat, lng]) => {
    const p = project(lat, lng);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  })
  .join(' ');

function IndiaMapView({ places = [] }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div className="panel" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <h3 style={{ margin: 0 }}>Interactive India Destination Map</h3>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Showing {places.length} geocoded destinations across 28 States &amp; 8 Union Territories. Click any pin to open its guide.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
            <span key={cat} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--ink-soft)' }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: color, display: 'inline-block' }} />
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.7fr) minmax(240px, 1fr)', gap: 18, alignItems: 'start' }}>
        <div style={{ background: '#edf4fa', borderRadius: 14, border: '1px solid var(--line)', overflow: 'hidden' }}>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            style={{ width: '100%', height: 'auto', maxHeight: 540, display: 'block' }}
            role="img"
            aria-label="Interactive map of Indian travel destinations"
          >
            {/* Subtle lat/lng grid */}
            {[10, 15, 20, 25, 30, 35].map((lat) => {
              const y = project(lat, 75).y;
              return <line key={lat} x1={20} x2={WIDTH - 20} y1={y} y2={y} stroke="#dbe7f2" strokeDasharray="4 4" />;
            })}
            <polygon points={INDIA_OUTLINE} fill="#dcecf8" stroke="#7da8c9" strokeWidth="2.5" strokeLinejoin="round" />

            {places.map((p) => {
              if (p.lat == null || p.lng == null) return null;
              const { x, y } = project(p.lat, p.lng);
              const color = CATEGORY_COLORS[p.category] || '#0e5a8a';
              const isActive = hovered?.id === p.id;
              return (
                <g
                  key={p.id}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHovered(p)}
                  onFocus={() => setHovered(p)}
                  onClick={() => navigate(`/places/${p.slug}`)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${p.city}, ${p.regionName}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') navigate(`/places/${p.slug}`);
                  }}
                >
                  {isActive && <circle cx={x} cy={y} r={14} fill={color} opacity={0.22} />}
                  <circle cx={x} cy={y} r={isActive ? 8 : 6} fill={color} stroke="#fff" strokeWidth={2} />
                </g>
              );
            })}
          </svg>
        </div>

        <aside style={{ background: 'var(--surface-alt)', borderRadius: 12, padding: 16, border: '1px solid var(--line)' }}>
          {hovered ? (
            <div style={{ display: 'grid', gap: 8 }}>
              <span className="role-badge" style={{ width: 'fit-content' }}>{hovered.category}</span>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{hovered.city}</h3>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                {hovered.regionName} · {hovered.regionZone} India
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: '0.86rem', marginTop: 4 }}>
                <strong>★ {Number(hovered.rating).toFixed(1)}</strong>
                <span>{formatINR(hovered.avgDailyCostInr)}/day</span>
                <span>{hovered.recommendedDays}d ideal</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                Coordinates: {Number(hovered.lat).toFixed(2)}°N, {Number(hovered.lng).toFixed(2)}°E
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ marginTop: 6 }}
                onClick={() => navigate(`/places/${hovered.slug}`)}
              >
                Open {hovered.city} Guide →
              </button>
            </div>
          ) : (
            <div style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
              <strong style={{ color: 'var(--ink)' }}>Hover or tap any pin</strong>
              <p style={{ margin: '6px 0 0' }}>
                Preview daily budgets, ratings, best seasons, and coordinates across India before opening the full guide.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default IndiaMapView;
