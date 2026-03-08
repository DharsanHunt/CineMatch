function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">🎬</span>
              <span className="footer__logo-text">Cine<span className="footer__logo-accent">Match</span></span>
            </div>
            <p className="footer__description">
              CineMatch is your AI-powered movie discovery platform. Find your next favorite film with personalized recommendations.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="footer__social-link" aria-label="Instagram">📸</a>
              <a href="#" className="footer__social-link" aria-label="YouTube">▶</a>
              <a href="#" className="footer__social-link" aria-label="GitHub">🐙</a>
            </div>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#explore">Explore</a></li>
              <li><a href="#genres">Genres</a></li>
              <li><a href="#recommendations">Recommendations</a></li>
              <li><a href="#watchlist">Watchlist</a></li>
            </ul>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">Genres</h4>
            <ul>
              <li><a href="#">Action</a></li>
              <li><a href="#">Sci-Fi</a></li>
              <li><a href="#">Drama</a></li>
              <li><a href="#">Comedy</a></li>
              <li><a href="#">Horror</a></li>
            </ul>
          </div>

          <div className="footer__links">
            <h4 className="footer__links-title">About</h4>
            <ul>
              <li><a href="#">About CineMatch</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; 2026 CineMatch. All rights reserved. Made with ❤️ for movie lovers.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
