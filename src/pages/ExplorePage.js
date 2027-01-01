import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest, captureUtmParams, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import DestinationCard from '../components/DestinationCard';
import IndiaMapView from '../components/IndiaMapView';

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

  const handleAddToTrip = async (place) => {
    if (!user) {
      notify('Sign in to build and save trip itineraries.');
      navigate('/login');
      return;
    }
    try {
      const listRes = await apiRequest('/api/itineraries');
      let targetTrip = listRes.itineraries?.[0];
      if (!targetTrip) {
        const created = await apiRequest('/api/itineraries', {
          method: 'POST',
          body: { title: 'My India Trip', travelers: 2, budgetTier: 'standard' },
        });
        targetTrip = created.itinerary;
      }
      await apiRequest(`/api/itineraries/${targetTrip.id}/items`, {
        method: 'POST',
        body: { placeId: place.id, daysAllocated: place.recommendedDays || 2 },
      });
      notify(`Added ${place.city} to "${targetTrip.title}"`);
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
            <h1>Discover India. Plan Smart. Budget With Confidence.</h1>
            <p>
              Explore all 28 States and 8 Union Territories with curated attractions, daily INR cost estimates,
              traveler reviews, and a full multi-day trip planner.
            </p>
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
              <strong>{facets?.totals?.spots ?? 60}+</strong>
              <span>Verified Attractions</span>
            </div>
            <div className="hero-stat">
              <strong>{facets?.totals?.avgDailyCostInr ? formatINR(facets.totals.avgDailyCostInr) : '₹3,200'}</strong>
              <span>Avg. Daily Budget</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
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
                  aria-label="Filter by max daily budget"
                  value={maxBudget}
                  onChange={(e) => {
                    setMaxBudget(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">Any Budget</option>
                  <option value="2500">Under ₹2,500/day</option>
                  <option value="3500">Under ₹3,500/day</option>
                  <option value="4500">Under ₹4,500/day</option>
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
                  <option value="budget_asc">Lowest Budget</option>
                  <option value="budget_desc">Highest Budget</option>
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
                      onToggleBookmark={handleToggleBookmark}
                      onAddToTrip={handleAddToTrip}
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
