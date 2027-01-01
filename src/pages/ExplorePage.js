import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest, captureUtmParams } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import DestinationCard from '../components/DestinationCard';
import IndiaMapView from '../components/IndiaMapView';
import SafetyAlertBanner from '../components/SafetyAlertBanner';

const ZONES = ['All Zones', 'North', 'South', 'East', 'West', 'Central', 'Northeast', 'Islands'];

function ExplorePage({ notify }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [facets, setFacets] = useState(null);
  const [regions, setRegions] = useState([]);
  const [places, setPlaces] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [zone, setZone] = useState(searchParams.get('zone') || 'All Zones');
  const [maxBudget, setMaxBudget] = useState(searchParams.get('maxBudget') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
  const [regionFilter, setRegionFilter] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [mapPlaces, setMapPlaces] = useState([]);
  const [weatherBySlug, setWeatherBySlug] = useState({});
  const [seasonalNow, setSeasonalNow] = useState(null);

  useEffect(() => {
    document.title = 'TourHub — Explore India Travel Guide & Smart Trip Planner';
    const utm = captureUtmParams();
    apiRequest('/api/analytics/event', {
      method: 'POST',
      body: { eventType: 'page_view', ...utm, metadata: { path: '/' } },
    }).catch(() => {});
  }, []);

  useEffect(() => {
    Promise.all([apiRequest('/api/facets'), apiRequest('/api/regions'), apiRequest('/api/map/places')])
      .then(([fRes, rRes, mRes]) => {
        setFacets(fRes);
        setRegions(rRes.regions || []);
        setMapPlaces(mRes.places || []);
      })
      .catch(() => {});

    const curMonth = new Date().getMonth() + 1;
    apiRequest(`/api/seasons/recommend?month=${curMonth}`)
      .then((res) => setSeasonalNow(res))
      .catch(() => {});

    const fetchWeather = () => {
      apiRequest('/api/weather-all')
        .then((res) => { if (res.available) setWeatherBySlug(res.bySlug || {}); })
        .catch(() => {});
    };
    fetchWeather();
    const timer = window.setInterval(fetchWeather, 15 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const loadPlaces = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const utm = captureUtmParams();
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (selectedRegion) params.set('region', selectedRegion);
      if (category && category !== 'All') params.set('category', category);
      if (zone && zone !== 'All Zones') params.set('zone', zone);
      if (maxBudget) params.set('maxBudget', maxBudget);
      params.set('sort', sort);
      params.set('page', String(page));
      params.set('limit', '12');
      params.set('utm_source', utm.utmSource);
      params.set('utm_medium', utm.utmMedium);
      params.set('utm_campaign', utm.utmCampaign);

      const res = await apiRequest(`/api/places?${params.toString()}`);
      setPlaces(res.items || []);
      setPagination(res.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message || 'Could not load destinations.');
    } finally {
      setLoading(false);
    }
  }, [query, selectedRegion, category, zone, maxBudget, sort, page, user]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadPlaces();
  }, [loadPlaces]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query) next.set('q', query);
    if (selectedRegion) next.set('region', selectedRegion);
    if (category && category !== 'All') next.set('category', category);
    if (zone && zone !== 'All Zones') next.set('zone', zone);
    if (maxBudget) next.set('maxBudget', maxBudget);
    if (sort !== 'popular') next.set('sort', sort);
    if (page > 1) next.set('page', String(page));
    setSearchParams(next, { replace: true });
  }, [query, selectedRegion, category, zone, maxBudget, sort, page, setSearchParams]);

  const statesList = useMemo(
    () =>
      regions
        .filter((r) => r.type === 'State')
        .filter((r) => r.name.toLowerCase().includes(regionFilter.toLowerCase())),
    [regions, regionFilter]
  );

  const utList = useMemo(
    () =>
      regions
        .filter((r) => r.type === 'Union Territory')
        .filter((r) => r.name.toLowerCase().includes(regionFilter.toLowerCase())),
    [regions, regionFilter]
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    setQuery(searchInput.trim());
  };

  const resetFilters = () => {
    setSearchInput('');
    setQuery('');
    setSelectedRegion('');
    setCategory('All');
    setZone('All Zones');
    setMaxBudget('');
    setSort('popular');
    setPage(1);
  };

  const handleToggleBookmark = async (place) => {
    if (!user) {
      notify('Sign in to save destinations to your wishlist.');
      navigate('/login');
      return;
    }
    try {
      const res = await apiRequest('/api/bookmarks/toggle', {
        method: 'POST',
        body: { placeId: place.id },
      });
      setPlaces((prev) =>
        prev.map((p) => (p.id === place.id ? { ...p, isBookmarked: res.isBookmarked } : p))
      );
      notify(res.isBookmarked ? `Saved ${place.city} to wishlist` : `Removed ${place.city} from saved`);
    } catch (err) {
      notify(err.message);
    }
  };

  const categories = useMemo(
    () => ['All', ...(facets?.categories?.map((c) => c.category) || [])],
    [facets]
  );

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Your Living Encyclopedia of India’s Places.</h1>
            <p>
              No price packages — explore all 28 States and 8 Union Territories with rich place histories, live weather,
              month-by-month season guides, local food, how to reach, and tailored day-by-day state itineraries.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              <Link to="/seasons" className="btn btn-accent btn-sm">🗓 Best Places by Month</Link>
              <Link to="/itineraries" className="btn btn-outline btn-sm" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>🧭 State Day-by-Day Itineraries</Link>
            </div>
            <form className="hero-search" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                aria-label="Search destinations, states, or attractions"
                placeholder="Search Jaipur, Hampi, beaches, UNESCO, Taj Mahal..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button type="submit" className="btn btn-accent">
                Search
              </button>
            </form>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{facets?.totals?.regions ?? 36}</strong>
              <span>States &amp; Union Territories</span>
            </div>
            <div className="hero-stat">
              <strong>{facets?.totals?.places ?? 50}+</strong>
              <span>Curated Destinations</span>
            </div>
            <div className="hero-stat">
              <strong>{facets?.totals?.spots ? `${facets.totals.spots}+` : '150+'}</strong>
              <span>Attractions &amp; Guides</span>
            </div>
            <div className="hero-stat">
              <strong>Live</strong>
              <span>Current Weather &amp; Seasons</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <SafetyAlertBanner />

        {seasonalNow && seasonalNow.idealPlaces?.length > 0 && (
          <section className="panel" style={{ marginBottom: 18, background: 'linear-gradient(125deg, #f3f9fe 0%, #fffaf2 100%)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 10 }}>
              <div>
                <strong style={{ fontSize: '1.02rem' }}>🗓 Best Places to Visit This Month ({seasonalNow.monthName} — {seasonalNow.season.name})</strong>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-soft)' }}>{seasonalNow.season.vibe}</div>
              </div>
              <Link to="/seasons" className="btn btn-outline btn-sm">See All 12 Months &amp; Itineraries →</Link>
            </div>
            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
              {seasonalNow.idealPlaces.slice(0, 8).map((sp) => (
                <Link
                  key={sp.id}
                  to={`/places/${sp.slug}`}
                  className="season-spotlight-chip"
                >
                  <strong>{sp.city}</strong>
                  <span>{sp.regionName}{weatherBySlug[sp.slug] ? ` · ${weatherBySlug[sp.slug].icon} ${weatherBySlug[sp.slug].tempC}°C` : ''}</span>
                  {sp.festival && <small>✨ {sp.festival}</small>}
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="chip-row" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip${category === cat ? ' active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="explore-layout">
          <aside className="sidebar" aria-label="States and Union Territories">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>States &amp; UTs</h2>
              {selectedRegion && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSelectedRegion('');
                    setPage(1);
                  }}
                >
                  All
                </button>
              )}
            </div>

            <input
              type="text"
              className="input"
              placeholder="Filter regions..."
              aria-label="Filter states and union territories"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
            />

            <div className="sidebar-scroll">
              <button
                type="button"
                className={`region-btn${selectedRegion === '' ? ' active' : ''}`}
                onClick={() => {
                  setSelectedRegion('');
                  setPage(1);
                }}
              >
                <span>All India</span>
                <span className="count-pill">{facets?.totals?.places ?? ''}</span>
              </button>

              {statesList.length > 0 && (
                <>
                  <div className="sidebar-group-title">States ({statesList.length})</div>
                  {statesList.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`region-btn${selectedRegion === r.slug ? ' active' : ''}`}
                      onClick={() => {
                        setSelectedRegion(r.slug);
                        setPage(1);
                      }}
                    >
                      <span>{r.name}</span>
                      <span className="count-pill">{r.placeCount}</span>
                    </button>
                  ))}
                </>
              )}

              {utList.length > 0 && (
                <>
                  <div className="sidebar-group-title">Union Territories ({utList.length})</div>
                  {utList.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      className={`region-btn${selectedRegion === r.slug ? ' active' : ''}`}
                      onClick={() => {
                        setSelectedRegion(r.slug);
                        setPage(1);
                      }}
                    >
                      <span>{r.name}</span>
                      <span className="count-pill">{r.placeCount}</span>
                    </button>
                  ))}
                </>
              )}
            </div>
          </aside>

          <main>
            <div className="toolbar">
              <div className="toolbar-group">
                <strong style={{ fontSize: '0.92rem' }}>
                  {pagination.total} destination{pagination.total === 1 ? '' : 's'}
                </strong>
                {(query || selectedRegion || category !== 'All' || zone !== 'All Zones' || maxBudget) && (
                  <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
                    Clear filters
                  </button>
                )}
              </div>

              <div className="toolbar-group">
                <select
                  className="select"
                  aria-label="Filter by zone"
                  value={zone}
                  onChange={(e) => {
                    setZone(e.target.value);
                    setPage(1);
                  }}
                >
                  {ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>

                <select
                  className="select"
                  aria-label="Filter by season"
                  value={searchParams.get('season') || ''}
                  onChange={(e) => {
                    const next = new URLSearchParams(searchParams);
                    if (e.target.value) next.set('season', e.target.value);
                    else next.delete('season');
                    setSearchParams(next, { replace: true });
                    if (e.target.value) navigate(`/seasons`);
                  }}
                >
                  <option value="">All Seasons</option>
                  <option value="winter">Best in Winter</option>
                  <option value="summer">Best in Summer</option>
                  <option value="monsoon">Best in Monsoon</option>
                </select>

                <select
                  className="select"
                  aria-label="Sort destinations"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name (A–Z)</option>
                </select>

                <div style={{ display: 'inline-flex', border: '1px solid var(--line)', borderRadius: 9, overflow: 'hidden' }}>
                  <button
                    type="button"
                    className={`btn btn-sm${viewMode === 'grid' ? ' btn-primary' : ' btn-outline'}`}
                    style={{ borderRadius: 0, border: 'none' }}
                    onClick={() => setViewMode('grid')}
                  >
                    Cards
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm${viewMode === 'map' ? ' btn-primary' : ' btn-outline'}`}
                    style={{ borderRadius: 0, border: 'none' }}
                    onClick={() => setViewMode('map')}
                  >
                    India Map
                  </button>
                </div>
              </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}

            {viewMode === 'map' ? (
              <IndiaMapView
                places={mapPlaces.filter((mp) => {
                  if (category !== 'All' && mp.category !== category) return false;
                  if (zone !== 'All Zones' && mp.regionZone !== zone) return false;
                  if (maxBudget && mp.avgDailyCostInr > Number(maxBudget)) return false;
                  if (query && !`${mp.city} ${mp.regionName} ${mp.category}`.toLowerCase().includes(query.toLowerCase())) return false;
                  return true;
                })}
              />
            ) : loading ? (
              <div className="empty-state">Loading destinations across India...</div>
            ) : places.length === 0 ? (
              <div className="empty-state">
                <h3 style={{ marginTop: 0 }}>No destinations matched your filters</h3>
                <p>
                  We logged this search term in our content-gap analytics so admins know what to add next.
                </p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>
                  Show all destinations
                </button>
              </div>
            ) : (
              <>
                <div className="card-grid">
                  {places.map((place) => (
                    <DestinationCard
                      key={place.id}
                      place={place}
                      liveWeather={weatherBySlug[place.slug]}
                      onToggleBookmark={handleToggleBookmark}
                    />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className="pagination">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      ← Previous
                    </button>
                    <span style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                      Page {pagination.page} of {pagination.totalPages}
                    </span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={page >= pagination.totalPages}
                      onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default ExplorePage;
