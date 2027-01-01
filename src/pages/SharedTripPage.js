import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiRequest, formatINR } from '../lib/api';

function SharedTripPage() {
  const { token } = useParams();
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest(`/api/trips/shared/${token}`, { token: '' })
      .then((res) => {
        setTrip(res.trip);
        document.title = `${res.trip.title} — Shared Itinerary | TourHub`;
      })
      .catch((err) => setError(err.message || 'Shared trip not found.'))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) {
    return (
      <div className="container page-section">
        <div className="empty-state">Loading shared itinerary...</div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Shared trip unavailable</h2>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary">Explore India</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div className="panel" style={{ maxWidth: 920, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <span className="role-badge">Shared Read-Only Itinerary</span>
            <h1 style={{ margin: '8px 0 4px' }}>{trip.title}</h1>
            <p style={{ margin: 0, color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
              Planned by <strong>{trip.ownerName}</strong> · {trip.travelers} traveler(s) · {trip.budgetTier} tier · {trip.budget.totalDays} days
            </p>
          </div>
          <div className="no-print" style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>Print / Save PDF</button>
            <Link to="/" className="btn btn-primary btn-sm">Plan Your Own</Link>
          </div>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Total Estimate</div>
            <div className="kpi-value" style={{ color: 'var(--brand)' }}>{formatINR(trip.budget.total)}</div>
            <div className="kpi-sub">Includes 10% buffer</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Per Person</div>
            <div className="kpi-value">{formatINR(trip.budget.perPerson)}</div>
            <div className="kpi-sub">{trip.travelers} traveler(s)</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Duration</div>
            <div className="kpi-value">{trip.budget.totalDays} days</div>
            <div className="kpi-sub">{trip.items.length} destinations</div>
          </div>
        </div>

        {trip.notes && (
          <div className="alert alert-success" style={{ marginBottom: 20 }}>
            <strong>Trip Notes:</strong> {trip.notes}
          </div>
        )}

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Day</th><th>Destination</th><th>State / UT</th><th>Days</th><th>Daily Cost</th><th>Best Season</th><th>Notes</th></tr>
            </thead>
            <tbody>
              {trip.items.map((item) => (
                <tr key={item.id}>
                  <td><strong>Day {item.dayNumber}</strong></td>
                  <td><Link to={`/places/${item.slug}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>{item.city}</Link></td>
                  <td>{item.regionName}</td>
                  <td>{item.daysAllocated}d</td>
                  <td>{formatINR(item.avgDailyCostInr)}</td>
                  <td>{item.bestSeason}</td>
                  <td>{item.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default SharedTripPage;
