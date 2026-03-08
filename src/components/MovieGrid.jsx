import MovieCard from './MovieCard';

function MovieGrid({ movies, onViewDetails, onAddToWatchlist, onRecommendSimilar, watchlist, title, subtitle }) {
  if (!movies || movies.length === 0) {
    return (
      <div className="movie-grid__empty">
        <div className="movie-grid__empty-icon">🎬</div>
        <h3>No movies found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="movie-grid__wrapper">
      {title && (
        <div className="movie-grid__header">
          <h2 className="movie-grid__title">{title}</h2>
          {subtitle && <p className="movie-grid__subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <div key={movie.id} className="movie-grid__item" style={{ animationDelay: `${index * 0.05}s` }}>
            <MovieCard
              movie={movie}
              onViewDetails={onViewDetails}
              onAddToWatchlist={onAddToWatchlist}
              onRecommendSimilar={onRecommendSimilar}
              isInWatchlist={watchlist.some(w => w.id === movie.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;
