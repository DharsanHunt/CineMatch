import MovieCard from './MovieCard';

function Watchlist({ watchlist, onViewDetails, onAddToWatchlist, onRecommendSimilar }) {
  return (
    <section className="watchlist-section" id="watchlist">
      <div className="watchlist-section__header">
        <h2 className="watchlist-section__title">
          <span className="watchlist-section__title-icon">📋</span>
          Your Watchlist
        </h2>
        <p className="watchlist-section__subtitle">
          {watchlist.length > 0
            ? `You have ${watchlist.length} movie${watchlist.length > 1 ? 's' : ''} saved`
            : 'Start adding movies to your watchlist'}
        </p>
      </div>

      {watchlist.length > 0 ? (
        <div className="watchlist-section__grid">
          {watchlist.map((movie, index) => (
            <div key={movie.id} className="watchlist-section__item" style={{ animationDelay: `${index * 0.05}s` }}>
              <MovieCard
                movie={movie}
                onViewDetails={onViewDetails}
                onAddToWatchlist={onAddToWatchlist}
                onRecommendSimilar={onRecommendSimilar}
                isInWatchlist={true}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="watchlist-section__empty">
          <div className="watchlist-section__empty-icon">🍿</div>
          <h3>Your watchlist is empty</h3>
          <p>Browse movies and click "Add to Watchlist" to save them here</p>
        </div>
      )}
    </section>
  );
}

export default Watchlist;
