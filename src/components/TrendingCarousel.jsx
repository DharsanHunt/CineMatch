import { useRef, useState, useEffect } from 'react';
import MovieCard from './MovieCard';

function TrendingCarousel({ movies, onViewDetails, onAddToWatchlist, onRecommendSimilar, watchlist }) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', updateScrollButtons);
      updateScrollButtons();
      return () => el.removeEventListener('scroll', updateScrollButtons);
    }
  }, [movies]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  // Sort by rating for trending
  const trendingMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 15);

  return (
    <section className="trending" id="trending">
      <div className="trending__header">
        <h2 className="trending__title">
          <span className="trending__title-icon">🔥</span>
          Trending Now
        </h2>
        <p className="trending__subtitle">The highest rated movies in our collection</p>
        <div className="trending__nav">
          <button
            className={`trending__nav-btn ${!canScrollLeft ? 'trending__nav-btn--disabled' : ''}`}
            onClick={() => scroll(-1)}
            disabled={!canScrollLeft}
          >
            ←
          </button>
          <button
            className={`trending__nav-btn ${!canScrollRight ? 'trending__nav-btn--disabled' : ''}`}
            onClick={() => scroll(1)}
            disabled={!canScrollRight}
          >
            →
          </button>
        </div>
      </div>
      <div className="trending__track" ref={scrollRef}>
        {trendingMovies.map((movie) => (
          <div key={movie.id} className="trending__card">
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
    </section>
  );
}

export default TrendingCarousel;
