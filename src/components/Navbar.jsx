import { useState, useEffect } from 'react';

function Navbar({ activeSection, onNavigate, watchlistCount, onRandomMovie }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'explore', label: 'Explore' },
    { id: 'genres', label: 'Genres' },
    { id: 'recommendations', label: 'Recommendations' },
    { id: 'watchlist', label: 'Watchlist' },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        <div className="navbar__logo" onClick={() => handleNavClick('home')}>
          <span className="navbar__logo-icon">🎬</span>
          <span className="navbar__logo-text">Cine<span className="navbar__logo-accent">Match</span></span>
        </div>

        <ul className={`navbar__menu ${mobileOpen ? 'navbar__menu--open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id} className="navbar__item">
              <button
                className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
                {item.id === 'watchlist' && watchlistCount > 0 && (
                  <span className="navbar__badge">{watchlistCount}</span>
                )}
              </button>
            </li>
          ))}
          <li className="navbar__item">
            <button className="navbar__link navbar__random-btn" onClick={onRandomMovie}>
              🎲 Random
            </button>
          </li>
        </ul>

        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
