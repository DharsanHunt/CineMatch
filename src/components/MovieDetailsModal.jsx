import { useEffect, useRef } from 'react';

function MovieDetailsModal({ movie, onClose, onAddToWatchlist, isInWatchlist, similarMovies, onViewDetails }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) onClose();
  };

  if (!movie) return null;

  const ratingColor = movie.rating >= 8.5 ? '#00e676' : movie.rating >= 7.5 ? '#ffab00' : '#ff5252';

  return (
    <div className="modal-backdrop" ref={modalRef} onClick={handleBackdropClick}>
      <div className="modal">
        <button className="modal__close" onClick={onClose}>✕</button>

        <div className="modal__hero">
          <img className="modal__poster" src={movie.poster} alt={movie.title} />
          <div className="modal__hero-overlay"></div>
          <div className="modal__hero-info">
            <h1 className="modal__title">{movie.title}</h1>
            <div className="modal__meta-row">
              <span className="modal__rating-badge" style={{ background: ratingColor }}>
                ⭐ {movie.rating}
              </span>
              <span className="modal__meta-item">{movie.year}</span>
              <span className="modal__meta-item">{movie.runtime}</span>
              <span className="modal__meta-item">{movie.genre}</span>
            </div>
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__section">
            <h3 className="modal__section-title">Synopsis</h3>
            <p className="modal__description">{movie.description}</p>
          </div>

          {movie.director && (
            <div className="modal__section">
              <h3 className="modal__section-title">Director</h3>
              <p className="modal__detail">{movie.director}</p>
            </div>
          )}

          {movie.cast && movie.cast.length > 0 && (
            <div className="modal__section">
              <h3 className="modal__section-title">Cast</h3>
              <div className="modal__cast">
                {movie.cast.map((actor, i) => (
                  <span key={i} className="modal__cast-member">{actor}</span>
                ))}
              </div>
            </div>
          )}

          <div className="modal__section">
            <h3 className="modal__section-title">Tags</h3>
            <div className="modal__tags">
              {movie.tags.map((tag, i) => (
                <span key={i} className="modal__tag">{tag}</span>
              ))}
            </div>
          </div>

          <div className="modal__actions">
            <button
              className={`modal__action-btn ${isInWatchlist ? 'modal__action-btn--active' : ''}`}
              onClick={() => onAddToWatchlist(movie)}
            >
              {isInWatchlist ? '✅ In Watchlist' : '➕ Add to Watchlist'}
            </button>
          </div>

          {similarMovies && similarMovies.length > 0 && (
            <div className="modal__section">
              <h3 className="modal__section-title">Similar Movies</h3>
              <div className="modal__similar">
                {similarMovies.slice(0, 5).map((sim) => (
                  <div key={sim.id} className="modal__similar-card" onClick={() => onViewDetails(sim)}>
                    <img className="modal__similar-poster" src={sim.poster} alt={sim.title} />
                    <div className="modal__similar-info">
                      <span className="modal__similar-title">{sim.title}</span>
                      <span className="modal__similar-rating">⭐ {sim.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetailsModal;
