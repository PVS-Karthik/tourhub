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
  const [weather, setWeather] = useState(null);
  const [spotTypeFilter, setSpotTypeFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadPlace = useCallback(async () => {
    setLoading(true);
    setError('');
    setWeather(null);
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

      document.title = `${res.place.city}, ${res.place.regionName} — Complete Travel Encyclopedia | TourHub`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && res.place.seoDescription) {
        meta.setAttribute('content', res.place.seoDescription);
      }

      // Fetch live current weather via Open-Meteo (free, no key)
      apiRequest(`/api/weather/${res.place.slug}`)
        .then((w) => setWeather(w))
        .catch(() => setWeather({ available: false, reason: 'Live weather temporarily unavailable.' }));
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

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      apiRequest('/api/analytics/event', {
        method: 'POST',
        body: { eventType: 'share_click', placeId: place.id },
      }).catch(() => {});
      notify('Destination guide link copied!');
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
        <div className="empty-state">Loading complete encyclopedia guide...</div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Destination not found</h2>
          <p>{error}</p>
          <Link to="/" className="btn btn-primary">← Back to Explore</Link>
        </div>
      </div>
    );
  }

  const g = place.guide || {};
  const seasonCalendar = g.seasonCalendar || [];
  const spots = place.spots || g.spots || [];

  return (
    <div className="container page-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <Link to="/" className="btn btn-outline btn-sm">← Back to India Atlas</Link>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link to={`/itineraries?region=${place.regionSlug}&days=${place.recommendedDays || 3}`} className="btn btn-outline btn-sm">
            {place.regionName} Itinerary →
          </Link>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleShare}>Share Guide</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleToggleBookmark}>
            {place.isBookmarked ? '♥ Saved' : '♡ Save'}
          </button>
        </div>
      </div>

      {/* Wikipedia-style Hero */}
      <section className="detail-hero">
        <div className="detail-photo">
          <img
            src={place.img || FALLBACK_IMG}
            alt={`${place.city}, ${place.regionName}`}
            referrerPolicy="no-referrer"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
          />
        </div>

        <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="role-badge">{place.category}</span>
            <span className="count-pill">{place.regionZone} India</span>
            <span className="count-pill">{place.regionType}</span>
          </div>

          <h1 style={{ margin: 0, fontSize: '2.15rem', letterSpacing: '-0.02em' }}>{place.city}</h1>
          <div style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>
            {place.regionName}{place.regionCapital ? ` · State/UT Capital: ${place.regionCapital}` : ''}
          </div>
          <p style={{ margin: 0, color: 'var(--ink-soft)', lineHeight: 1.65 }}>
            {g.overview || place.summary}
          </p>

          {(g.styles || []).length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 2 }}>
              {g.styles.map((st) => (
                <Link key={st} to={`/seasons?style=${encodeURIComponent(st)}`} className="count-pill" style={{ background: 'var(--brand-soft)', color: 'var(--brand-dark)' }}>
                  {st}
                </Link>
              ))}
            </div>
          )}

          <div className="kpi-grid" style={{ marginBottom: 0, marginTop: 'auto' }}>
            <div className="kpi-card">
              <div className="kpi-label">Rating</div>
              <div className="kpi-value">★ {Number(place.rating).toFixed(1)}</div>
              <div className="kpi-sub">{place.reviewCount} reviews</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Best Months</div>
              <div className="kpi-value" style={{ fontSize: '1.15rem' }}>{place.bestSeason}</div>
              <div className="kpi-sub">Seasonal peak</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Ideal Stay</div>
              <div className="kpi-value">{place.recommendedDays || 2}d</div>
              <div className="kpi-sub">{spots.length} highlights</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contents Jump Strip */}
      <nav className="toc-strip" aria-label="Guide contents">
        <a href="#thoughts">Our Thoughts</a>
        <a href="#seasons">12-Month Calendar</a>
        <a href="#attractions">Attractions ({spots.length})</a>
        <a href="#culture">Food &amp; Culture</a>
        <a href="#reach">How to Reach</a>
        <a href="#reviews">Traveler Reviews</a>
      </nav>

      <div className="detail-grid">
        <div style={{ display: 'grid', gap: 20 }}>
          {/* Editorial Thoughts */}
          <section id="thoughts" className="thought-box">
            <h2 style={{ marginTop: 0 }}>Our Thoughts &amp; Insider Verdict</h2>
            <p style={{ margin: 0, lineHeight: 1.7 }}>{g.insiderThoughts}</p>
          </section>

          {/* 12-Month Season Calendar */}
          <section id="seasons" className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ margin: 0 }}>Best Time to Visit — 12-Month Guide</h2>
              <Link to="/seasons" className="btn btn-outline btn-sm">Compare All India →</Link>
            </div>
            <div className="season-grid">
              {seasonCalendar.map((m) => (
                <div key={m.month} className={`season-cell status-${m.status.toLowerCase()}`}>
                  <strong>{m.short}</strong>
                  <span>{m.label}</span>
                  {m.festival && <small title={m.festival}>✨ {m.festival.split(' ')[0]}</small>}
                </div>
              ))}
            </div>
          </section>

          {/* Attractions with Type Filter (Face of the City, Famous Temples, Malls & Shopping, etc.) */}
          <section id="attractions" className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ margin: 0 }}>Places to Visit in {place.city} ({spots.length})</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['All', ...Array.from(new Set(spots.map((s) => s.type).filter(Boolean)))].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`chip${spotTypeFilter === t ? ' active' : ''}`}
                    style={{ fontSize: '0.76rem', padding: '4px 10px' }}
                    onClick={() => setSpotTypeFilter(t)}
                  >
                    {t === 'Face of the City' ? '🌟 Face of the City'
                      : t === 'Famous Temple' ? '🛕 Famous Temple'
                        : t === 'Mall & Shopping' ? '🛍️ Mall & Shopping'
                          : t === 'Spiritual & Shrine' ? '🙏 Spiritual & Shrine'
                            : t}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gap: 14 }}>
              {(spotTypeFilter === 'All' ? spots : spots.filter((s) => s.type === spotTypeFilter)).map((spot, idx) => (
                <div
                  key={spot.id || idx}
                  style={{
                    border: spot.type === 'Face of the City' ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                    borderRadius: 12,
                    padding: 16,
                    background: spot.type === 'Face of the City' ? '#fffcf5' : 'var(--surface-alt)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{idx + 1}. {spot.name}</h3>
                      {spot.type && (
                        <span className={`festival-pill`} style={{ fontSize: '0.72rem' }}>
                          {spot.type === 'Face of the City' ? '🌟 ' : spot.type === 'Famous Temple' ? '🛕 ' : spot.type === 'Mall & Shopping' ? '🛍️ ' : ''}{spot.type}
                        </span>
                      )}
                    </div>
                    <span className="count-pill">
                      {spot.entryFeeInr > 0 ? `Govt. ticket ~${formatINR(spot.entryFeeInr)}` : 'Free / Open access'} · ~{spot.avgDurationHrs || 2} hrs
                    </span>
                  </div>
                  {spot.points?.length > 0 && (
                    <ul style={{ margin: '10px 0 0', paddingLeft: 18, color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
                      {spot.points.map((pt, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Culture, Food & Etiquette */}
          <section id="culture" className="panel">
            <h2 style={{ marginTop: 0 }}>Culture, Local Food &amp; Travel Tips</h2>
            <p style={{ margin: '0 0 12px', color: 'var(--ink-soft)', lineHeight: 1.65 }}>{g.culture}</p>
            <div className="two-col">
              <div style={{ background: 'var(--surface-alt)', padding: 14, borderRadius: 12, border: '1px solid var(--line)' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>🍽️ Must-Try Local Dishes</h3>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
                  {(g.food || []).map((f) => <li key={f} style={{ marginBottom: 4 }}>{f}</li>)}
                </ul>
              </div>
              <div style={{ background: 'var(--surface-alt)', padding: 14, borderRadius: 12, border: '1px solid var(--line)' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem' }}>🧭 Practical Tips &amp; Etiquette</h3>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--ink-soft)', fontSize: '0.88rem' }}>
                  {(g.travelTips || []).map((tip, i) => <li key={i} style={{ marginBottom: 4 }}>{tip}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {/* How to Reach */}
          <section id="reach" className="panel">
            <h2 style={{ marginTop: 0 }}>How to Reach {place.city}</h2>
            <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem', color: 'var(--ink-soft)' }}>
              <div><strong>✈️ By Air:</strong> {g.howToReach?.air}</div>
              <div><strong>🚆 By Rail:</strong> {g.howToReach?.rail}</div>
              <div><strong>🛣️ By Road:</strong> {g.howToReach?.road}</div>
            </div>
          </section>

          {/* Reviews */}
          <section id="reviews" className="panel">
            <h2 style={{ marginTop: 0 }}>Community Traveler Notes ({place.reviews?.length || 0})</h2>
            <form onSubmit={handleReviewSubmit} style={{ marginBottom: 20, paddingBottom: 18, borderBottom: '1px solid var(--line)' }}>
              <div className="field">
                <label htmlFor="review-rating">Your Rating</label>
                <select id="review-rating" className="select" value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ maxWidth: 180 }}>
                  <option value={5}>5 — Must visit</option>
                  <option value={4}>4 — Great</option>
                  <option value={3}>3 — Good</option>
                  <option value={2}>2 — Fair</option>
                  <option value={1}>1 — Skip</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="review-comment">Share tips, food spots or season advice</label>
                <textarea
                  id="review-comment"
                  className="textarea"
                  rows={3}
                  placeholder={user ? 'Best time of day, local cafés, safety or hidden spots...' : 'Sign in to share your travel notes'}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  minLength={8}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-sm" disabled={submittingReview}>
                {user ? (submittingReview ? 'Publishing...' : 'Post Note') : 'Sign in to Share'}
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
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteReview(rev.id)}>Delete</button>
                        )}
                      </div>
                    </div>
                    <p style={{ margin: '8px 0 4px', color: 'var(--ink-soft)', fontSize: '0.92rem' }}>{rev.comment}</p>
                    <small style={{ color: 'var(--ink-muted)' }}>{String(rev.createdAt).slice(0, 10)}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--ink-muted)' }}>No traveler notes yet — be the first to contribute to this guide!</p>
            )}
          </section>
        </div>

        {/* Sticky Weather + Quick Factbox Sidebar (NO price package calculator!) */}
        <aside style={{ position: 'sticky', top: 82, display: 'grid', gap: 16 }}>
          <div className="panel weather-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Live Weather Now</h2>
              <span className="count-pill">Open-Meteo</span>
            </div>

            {!weather ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', margin: 0 }}>Fetching current conditions for {place.city}…</p>
            ) : !weather.available ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', margin: 0 }}>{weather.reason}</p>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '6px 0 10px' }}>
                  <span style={{ fontSize: '2.6rem', lineHeight: 1 }}>{weather.current.icon}</span>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 800, lineHeight: 1 }}>{weather.current.tempC}°C</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                      {weather.current.condition} · Feels {weather.current.feelsLikeC}°C
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14, fontSize: '0.82rem', color: 'var(--ink-muted)', marginBottom: 10 }}>
                  <span>💧 Humidity: {weather.current.humidity}%</span>
                  <span>🌬️ Wind: {weather.current.windKmh} km/h</span>
                </div>
                <p style={{ margin: '0 0 12px', padding: '9px 11px', borderRadius: 10, background: 'var(--brand-soft)', fontSize: '0.84rem', color: 'var(--brand-dark)' }}>
                  {weather.current.verdict}
                </p>

                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 10, display: 'grid', gap: 6 }}>
                  <strong style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>5-Day Forecast</strong>
                  {(weather.forecast || []).map((f) => (
                    <div key={f.date} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
                      <span>{f.date.slice(5)}</span>
                      <span>{f.icon} {f.condition}</span>
                      <span style={{ fontWeight: 700 }}>{f.maxC}° / {f.minC}°</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 8, fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                  Source: {weather.source}{weather.cached ? ' (cached)' : ''} · Updated {String(weather.fetchedAt || '').slice(11, 16)} UTC
                </div>
              </>
            )}
          </div>

          <div className="panel">
            <h3 style={{ marginTop: 0 }}>Quick Factbox</h3>
            <div style={{ display: 'grid', gap: 8, fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
              <div><strong>State / UT:</strong> {place.regionName}</div>
              <div><strong>Zone:</strong> {place.regionZone} India</div>
              <div><strong>Category:</strong> {place.category}</div>
              <div><strong>Ideal Months:</strong> {place.bestSeason}</div>
              <div><strong>Ideal Duration:</strong> {place.recommendedDays || 2}–{(place.recommendedDays || 2) + 1} days</div>
              {place.lat && place.lng && (
                <div><strong>Coordinates:</strong> {Number(place.lat).toFixed(2)}°N, {Number(place.lng).toFixed(2)}°E</div>
              )}
            </div>
            <Link to={`/itineraries?region=${place.regionSlug}&days=${place.recommendedDays || 3}`} className="btn btn-accent" style={{ width: '100%', marginTop: 14 }}>
              Build {place.regionName} Day Plan →
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 34 }}>
          <h2>Related Destinations to Explore</h2>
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
