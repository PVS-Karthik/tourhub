import React from 'react';
import { Link } from 'react-router-dom';
import { FALLBACK_IMG, formatINR } from '../lib/api';

function DestinationCard({ place, onToggleBookmark, onAddToTrip }) {
  return (
    <article className="dest-card">
      <Link to={`/places/${place.slug}`} className="dest-img-wrap" aria-label={`View ${place.city}`}>
        <img
          src={place.img || FALLBACK_IMG}
          alt={`${place.city}, ${place.regionName}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />
        <span className="badge-cat">{place.category}</span>
        {onToggleBookmark && (
          <button
            type="button"
            className={`bookmark-fab${place.isBookmarked ? ' saved' : ''}`}
            aria-label={place.isBookmarked ? `Remove ${place.city} from saved` : `Save ${place.city}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleBookmark(place);
            }}
          >
            {place.isBookmarked ? '♥' : '♡'}
          </button>
        )}
      </Link>

      <div className="dest-body">
        <div className="dest-title-row">
          <Link to={`/places/${place.slug}`}>
            <h3 className="dest-title">{place.city}</h3>
          </Link>
          <span className="rating-pill" title="Average traveler rating">★ {Number(place.rating || 4.5).toFixed(1)}</span>
        </div>

        <div className="dest-meta">
          {place.regionName} · {place.bestSeason} · {place.spotCount} spots
        </div>

        <p className="dest-summary">{place.summary}</p>

        <div className="dest-footer">
          <div className="price-tag">
            {formatINR(place.avgDailyCostInr)} <span>/ day</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {onAddToTrip && (
              <button type="button" className="btn btn-outline btn-sm" onClick={() => onAddToTrip(place)}>
                + Trip
              </button>
            )}
            <Link to={`/places/${place.slug}`} className="btn btn-primary btn-sm">
              Explore
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
