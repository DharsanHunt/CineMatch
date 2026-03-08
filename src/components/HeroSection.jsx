function HeroSection({ onNavigate, onSearch }) {
  return (
    <section className="hero" id="home">
      <div className="hero__overlay"></div>
      <div className="hero__particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="hero__particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}></div>
        ))}
      </div>
      <div className="hero__content">
        <div className="hero__badge">🎬 Personalized Recommendations</div>
        <h1 className="hero__title">
          Discover Your Next<br />
          <span className="hero__title-accent">Favorite Movie</span>
        </h1>
        <p className="hero__subtitle">
          CineMatch uses intelligent algorithms to analyze your taste and recommend 
          movies you'll love. Explore thousands of titles across every genre.
        </p>
        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={() => onNavigate('explore')}>
            <span>🎬</span> Explore Movies
          </button>
          <button className="hero__btn hero__btn--secondary" onClick={() => onNavigate('recommendations')}>
            <span>✨</span> Get Recommendations
          </button>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">40+</span>
            <span className="hero__stat-label">Curated Movies</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">8</span>
            <span className="hero__stat-label">Genres</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-number">6</span>
            <span className="hero__stat-label">Mood Filters</span>
          </div>
        </div>
      </div>
      <div className="hero__scroll-indicator" onClick={() => onNavigate('explore')}>
        <span>Scroll to Explore</span>
        <div className="hero__scroll-arrow">↓</div>
      </div>
    </section>
  );
}

export default HeroSection;
