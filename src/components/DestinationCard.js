import React from 'react';
import { Link } from 'react-router-dom';
import { FALLBACK_IMG } from '../lib/api';

function DestinationCard({ place, liveWeather, onToggleBookmark }) {
  return (
    <article className="dest-card">
      <Link to={`/places/${place.slug}`} className="dest-img-wrap" aria-label={`Read guide for ${place.city}`}>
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
        {liveWeather && (
          <span
            className={`weather-fab${liveWeather.severity && liveWeather.severity !== 'Normal' ? ' weather-alert' : ''}`}
            title={`Live weather: ${liveWeather.condition}, Wind ${liveWeather.windKmh} km/h`}
          >
            {liveWeather.icon} {liveWeather.tempC}°C
            {liveWeather.advisory ? ' ⚠️' : ''}
          </span>
        )}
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
          <span className="rating-pill" title="Traveler rating">★ {Number(place.rating || 4.5).toFixed(1)}</span>
        </div>

        <div className="dest-meta">
          {place.regionName} · Ideal: {place.recommendedDays || 2}d · {Math.max(3, place.spotCount || 0)} highlights
        </div>

        <p className="dest-summary">{place.summary}</p>

        <div className="dest-footer">
          <span className="season-pill" title="Best months to visit">
            🗓 {place.bestSeason}
          </span>
          <Link to={`/places/${place.slug}`} className="btn btn-primary btn-sm">
            Read Guide →
          </Link>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
