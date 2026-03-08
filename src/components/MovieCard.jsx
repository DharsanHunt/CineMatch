import { useState } from 'react';

function MovieCard({ movie, onViewDetails, onAddToWatchlist, onRecommendSimilar, isInWatchlist }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const ratingColor = movie.rating >= 8.5 ? '#00e676' : movie.rating >= 7.5 ? '#ffab00' : '#ff5252';

  return (
    <div className="movie-card">
      <div className="movie-card__poster-wrap">
        {!imageLoaded && !imageError && (
          <div className="movie-card__skeleton">
            <div className="movie-card__skeleton-shimmer"></div>
          </div>
        )}
        {imageError ? (
          <div className="movie-card__poster-fallback">
            <span className="movie-card__poster-fallback-icon">🎬</span>
            <span className="movie-card__poster-fallback-title">{movie.title}</span>
          </div>
        ) : (
          <img
            className={`movie-card__poster ${imageLoaded ? 'movie-card__poster--loaded' : ''}`}
            src={movie.poster}
            alt={movie.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        )}
        <div className="movie-card__overlay">
          <div className="movie-card__actions">
            <button className="movie-card__action-btn" onClick={(e) => { e.stopPropagation(); onViewDetails(movie); }} title="View Details">
              👁️ Details
            </button>
            <button
              className={`movie-card__action-btn ${isInWatchlist ? 'movie-card__action-btn--active' : ''}`}
              onClick={(e) => { e.stopPropagation(); onAddToWatchlist(movie); }}
              title={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {isInWatchlist ? '✅' : '➕'} Watchlist
            </button>
            <button className="movie-card__action-btn" onClick={(e) => { e.stopPropagation(); onRecommendSimilar(movie); }} title="Recommend Similar">
              🔮 Similar
            </button>
          </div>
        </div>
        <div className="movie-card__rating" style={{ background: ratingColor }}>
          ⭐ {movie.rating}
        </div>
      </div>
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="movie-card__genre">{movie.genre}</span>
          <span className="movie-card__year">{movie.year}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
