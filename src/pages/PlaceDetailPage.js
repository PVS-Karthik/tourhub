import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { apiRequest, captureUtmParams, FALLBACK_IMG, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import DestinationCard from '../components/DestinationCard';

function PlaceDetailPage({ notify }) {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [place, setPlace] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Quick Trip Cost Estimator state
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(3);
  const [tier, setTier] = useState('standard');

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadPlace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const utm = captureUtmParams();
      const q = new URLSearchParams({
        utm_source: utm.utmSource,
        utm_medium: utm.utmMedium,
        utm_campaign: utm.utmCampaign,
      });
      const res = await apiRequest(`/api/places/${slug}?${q.toString()}`);
      setPlace(res.place);
      setRelated(res.related || []);
      setDays(res.place.recommendedDays || 2);

      // Dynamic SEO title & meta description
      document.title = res.place.seoTitle || `${res.place.city} Travel Guide | TourHub`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && res.place.seoDescription) {
        meta.setAttribute('content', res.place.seoDescription);
      }
    } catch (err) {
      setError(err.message || 'Destination not found.');
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadPlace();
  }, [loadPlace]);

  const handleToggleBookmark = async () => {
    if (!user) {
      notify('Sign in to save destinations.');
      navigate('/login');
      return;
    }
    const res = await apiRequest('/api/bookmarks/toggle', {
      method: 'POST',
      body: { placeId: place.id },
    });
    setPlace((prev) => ({ ...prev, isBookmarked: res.isBookmarked }));
    notify(res.isBookmarked ? `Saved ${place.city}` : `Removed ${place.city} from saved`);
  };

  const handleAddToTrip = async () => {
    if (!user) {
      notify('Sign in to add destinations to your trip planner.');
      navigate('/login');
      return;
    }
    try {
      const listRes = await apiRequest('/api/itineraries');
      let trip = listRes.itineraries?.[0];
      if (!trip) {
        const created = await apiRequest('/api/itineraries', {
          method: 'POST',
          body: { title: 'My India Trip', travelers, budgetTier: tier },
        });
        trip = created.itinerary;
      }
      await apiRequest(`/api/itineraries/${trip.id}/items`, {
        method: 'POST',
        body: { placeId: place.id, daysAllocated: days },
      });
      notify(`Added ${place.city} (${days} days) to "${trip.title}"`);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      apiRequest('/api/analytics/event', {
        method: 'POST',
        body: { eventType: 'share_click', placeId: place.id },
      }).catch(() => {});
      notify('Shareable destination link copied!');
    } catch {
      notify(window.location.href);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await apiRequest(`/api/places/${place.id}/reviews`, {
        method: 'POST',
        body: { rating, comment },
      });
      setPlace((prev) => ({
        ...prev,
        rating: res.rating,
        reviewCount: res.reviewCount,
        reviews: [res.review, ...(prev.reviews || [])],
      }));
      setComment('');
      notify('Review published!');
    } catch (err) {
      notify(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      const res = await apiRequest(`/api/reviews/${reviewId}`, { method: 'DELETE' });
      setPlace((prev) => ({
        ...prev,
        rating: res.rating,
        reviewCount: res.reviewCount,
        reviews: prev.reviews.filter((r) => r.id !== reviewId),
      }));
      notify('Review deleted.');
    } catch (err) {
      notify(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container page-section">
        <div className="empty-state">Loading destination guide...</div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Destination not found</h2>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary">
            ← Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const tierMult = tier === 'budget' ? 0.72 : tier === 'comfort' ? 1.45 : 1.0;
  const daily = place.avgDailyCostInr * tierMult;
  const rooms = Math.ceil(travelers / 2);
  const entryFees = (place.spots || []).reduce((acc, s) => acc + (s.entryFeeInr || 0), 0) * travelers;
  const stayEst = Math.round(daily * 0.45 * days * rooms);
  const foodEst = Math.round(daily * 0.30 * days * travelers);
  const transEst = Math.round(daily * 0.25 * days * travelers);
  const subtotal = stayEst + foodEst + transEst + entryFees;
  const totalEst = Math.round(subtotal * 1.1);

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <Link to="/" className="btn btn-outline btn-sm">
          ← Back to Explore
        </Link>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleShare}>
            Share link
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleToggleBookmark}>
            {place.isBookmarked ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
      </div>

      <section className="detail-hero">
        <div className="detail-photo">
          <img
            src={place.img || FALLBACK_IMG}
            alt={`${place.city}, ${place.regionName}`}
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = FALLBACK_IMG;
            }}
          />
        </div>

        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="role-badge">{place.category}</span>
            <span className="count-pill">{place.regionZone} India</span>
            <span className="count-pill">{place.regionType}</span>
          </div>

          <h1 style={{ margin: 0, fontSize: '2.1rem', letterSpacing: '-0.02em' }}>{place.city}</h1>
          <div style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>
            {place.regionName} {place.regionCapital ? `· Capital: ${place.regionCapital}` : ''}
          </div>
          <p style={{ margin: 0, color: 'var(--ink-soft)', lineHeight: 1.65 }}>{place.summary}</p>

          <div className="kpi-grid" style={{ marginBottom: 0, marginTop: 'auto' }}>
            <div className="kpi-card">
              <div className="kpi-label">Rating</div>
              <div className="kpi-value">★ {Number(place.rating).toFixed(1)}</div>
              <div className="kpi-sub">{place.reviewCount} reviews</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Daily Budget</div>
              <div className="kpi-value">{formatINR(place.avgDailyCostInr)}</div>
              <div className="kpi-sub">Best: {place.bestSeason}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Ideal Stay</div>
              <div className="kpi-value">{place.recommendedDays}d</div>
              <div className="kpi-sub">{place.viewsCount} views</div>
            </div>
          </div>
        </div>
      </section>

      <div className="detail-grid">
        <div>
          <section className="panel" style={{ marginBottom: 20 }}>
            <h2 style={{ marginTop: 0 }}>Must-Visit Attractions ({place.spots?.length || 0})</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              {(place.spots || []).map((spot) => (
                <div
                  key={spot.id}
                  style={{
                    border: '1px solid var(--line)',
                    borderRadius: 12,
                    padding: 16,
                    background: 'var(--surface-alt)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{spot.name}</h3>
                    <span className="count-pill">
                      {spot.entryFeeInr > 0 ? `Entry ~${formatINR(spot.entryFeeInr)}` : 'Free entry'} · ~{spot.avgDurationHrs} hrs
                    </span>
                  </div>
                  {spot.points?.length > 0 && (
                    <ul style={{ margin: '10px 0 0', paddingLeft: 18, color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
                      {spot.points.map((pt, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2 style={{ marginTop: 0 }}>Traveler Reviews ({place.reviews?.length || 0})</h2>

            <form onSubmit={handleReviewSubmit} style={{ marginBottom: 20, paddingBottom: 18, borderBottom: '1px solid var(--line)' }}>
              <div className="field">
                <label htmlFor="review-rating">Your Rating</label>
                <select
                  id="review-rating"
                  className="select"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  style={{ maxWidth: 180 }}
                >
                  <option value={5}>5 — Must visit</option>
                  <option value={4}>4 — Great</option>
                  <option value={3}>3 — Good</option>
                  <option value={2}>2 — Fair</option>
                  <option value={1}>1 — Skip</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="review-comment">Share tips or highlights</label>
                <textarea
                  id="review-comment"
                  className="textarea"
                  rows={3}
                  placeholder={user ? 'Best time to visit, food spots, safety or budget tips...' : 'Sign in to post a traveler review'}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  minLength={8}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm" disabled={submittingReview}>
                {user ? (submittingReview ? 'Publishing...' : 'Post Review') : 'Sign in to Review'}
              </button>
            </form>

            {place.reviews?.length ? (
              <div style={{ display: 'grid', gap: 12 }}>
                {place.reviews.map((rev) => (
                  <div key={rev.id} style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <strong>{rev.userName}</strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="rating-pill">★ {rev.rating}/5</span>
                        {user && (user.id === rev.userId || user.role === 'admin') && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteReview(rev.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ margin: '8px 0 4px', color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{rev.comment}</p>
                    <small style={{ color: 'var(--ink-muted)' }}>{String(rev.createdAt).slice(0, 10)}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--ink-muted)' }}>No reviews yet. Be the first to share a tip!</p>
            )}
          </section>
        </div>

        <aside className="panel" style={{ position: 'sticky', top: 82 }}>
          <h2 style={{ marginTop: 0 }}>Trip Cost Estimator</h2>
          <p style={{ margin: '0 0 14px', fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            Interactive estimate for {place.city} (includes 10% buffer).
          </p>

          <div className="field">
            <label htmlFor="est-days">Days: {days}</label>
            <input id="est-days" type="range" min={1} max={10} value={days} onChange={(e) => setDays(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
          <div className="field">
            <label htmlFor="est-travelers">Travelers: {travelers}</label>
            <input id="est-travelers" type="range" min={1} max={10} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} style={{ width: '100%' }} />
          </div>
          <div className="field">
            <label htmlFor="est-tier">Travel Style</label>
            <select id="est-tier" className="select" value={tier} onChange={(e) => setTier(e.target.value)}>
              <option value="budget">Budget (0.72×)</option>
              <option value="standard">Standard (1.0×)</option>
              <option value="comfort">Comfort (1.45×)</option>
            </select>
          </div>

          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, fontSize: '0.9rem', display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Stay ({rooms} room{rooms > 1 ? 's' : ''})</span><strong>{formatINR(stayEst)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Food &amp; Dining</span><strong>{formatINR(foodEst)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Local Transport</span><strong>{formatINR(transEst)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Attractions</span><strong>{formatINR(entryFees)}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--line)', paddingTop: 8, fontSize: '1.08rem' }}>
              <span>Total (+10% buffer)</span>
              <strong style={{ color: 'var(--brand)' }}>{formatINR(totalEst)}</strong>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', textAlign: 'right' }}>
              ~{formatINR(Math.round(totalEst / travelers))} per person
            </div>
          </div>

          <button type="button" className="btn btn-accent" style={{ width: '100%', marginTop: 16 }} onClick={handleAddToTrip}>
            + Add to Trip Planner
          </button>
        </aside>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 34 }}>
          <h2>Similar Destinations</h2>
          <div className="card-grid">
            {related.map((r) => (
              <DestinationCard key={r.id} place={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default PlaceDetailPage;
