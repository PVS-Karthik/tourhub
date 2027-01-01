import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import DestinationCard from '../components/DestinationCard';

function SavedPage({ notify }) {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Saved Wishlist & Destination Comparison | TourHub';
  }, []);

  const load = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await apiRequest('/api/bookmarks');
      setBookmarks(res.bookmarks || []);
    } catch (err) {
      notify(err.message);
    } finally {
      setLoading(false);
    }
  }, [user, notify]);

  useEffect(() => {
    load();
  }, [load]);

  const handleToggleBookmark = async (place) => {
    await apiRequest('/api/bookmarks/toggle', {
      method: 'POST',
      body: { placeId: place.id },
    });
    setBookmarks((prev) => prev.filter((b) => b.id !== place.id));
    notify(`Removed ${place.city} from saved`);
  };

  if (!user) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Saved Wishlist &amp; Side-by-Side Comparison</h2>
          <p>Sign in to bookmark destinations and compare costs, seasons, and ratings side by side.</p>
          <Link to="/login" className="btn btn-primary">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 style={{ margin: 0 }}>Saved Destinations ({bookmarks.length})</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>Compare your shortlisted spots before locking your trip.</p>
        </div>
        <Link to="/" className="btn btn-outline btn-sm">Explore More</Link>
      </div>

      {loading ? (
        <div className="empty-state">Loading wishlist...</div>
      ) : bookmarks.length === 0 ? (
        <div className="empty-state">
          <h3>Your wishlist is empty</h3>
          <p>Tap the heart icon on any destination card to save and compare it here.</p>
          <Link to="/" className="btn btn-primary">Browse India</Link>
        </div>
      ) : (
        <>
          <div className="card-grid" style={{ marginBottom: 28 }}>
            {bookmarks.map((place) => (
              <DestinationCard
                key={place.id}
                place={place}
                onToggleBookmark={handleToggleBookmark}
              />
            ))}
          </div>

          <section className="panel">
            <h2 style={{ marginTop: 0 }}>Quick Comparison Matrix</h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>City</th>
                    <th>State / UT</th>
                    <th>Category</th>
                    <th>Daily Cost</th>
                    <th>Ideal Stay</th>
                    <th>Best Season</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {bookmarks.map((b) => (
                    <tr key={b.id}>
                      <td><Link to={`/places/${b.slug}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>{b.city}</Link></td>
                      <td>{b.regionName}</td>
                      <td>{b.category}</td>
                      <td>{formatINR(b.avgDailyCostInr)}</td>
                      <td>{b.recommendedDays} days</td>
                      <td>{b.bestSeason}</td>
                      <td>★ {Number(b.rating).toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default SavedPage;
