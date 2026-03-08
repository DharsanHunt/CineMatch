import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SearchBar from './components/SearchBar';
import GenreFilter from './components/GenreFilter';
import MovieGrid from './components/MovieGrid';
import TrendingCarousel from './components/TrendingCarousel';
import RecommendationPanel from './components/RecommendationPanel';
import MovieDetailsModal from './components/MovieDetailsModal';
import Watchlist from './components/Watchlist';
import Footer from './components/Footer';
import movies from './data/movies';
import { genres, moods } from './data/genres';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [activeMood, setActiveMood] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Load watchlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('cinematch_watchlist');
      if (saved) setWatchlist(JSON.parse(saved));
    } catch (e) {
      console.error('Error loading watchlist:', e);
    }
  }, []);

  // Save watchlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cinematch_watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.error('Error saving watchlist:', e);
    }
  }, [watchlist]);

  // Scroll progress indicator + active section detection
  useEffect(() => {
    const sectionIds = ['home', 'explore', 'genres', 'recommendations', 'watchlist'];

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      const offset = 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigate to section
  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Search filtering
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  // Genre filtering
  const handleGenreSelect = useCallback((genre) => {
    setActiveGenre(genre);
  }, []);

  // Filter movies based on search and genre
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = searchQuery === '' ||
      movie.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGenre = activeGenre === 'All' || movie.genre === activeGenre;

    return matchesSearch && matchesGenre;
  });

  // View movie details
  const handleViewDetails = useCallback((movie) => {
    setSelectedMovie(movie);
  }, []);

  // Random movie
  const handleRandomMovie = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * movies.length);
    setSelectedMovie(movies[randomIndex]);
  }, []);

  // Toggle watchlist
  const handleToggleWatchlist = useCallback((movie) => {
    setWatchlist(prev => {
      const exists = prev.some(m => m.id === movie.id);
      if (exists) return prev.filter(m => m.id !== movie.id);
      return [...prev, movie];
    });
  }, []);

  // Recommend similar movies
  const handleRecommendSimilar = useCallback((movie) => {
    const similar = movies.filter(m =>
      m.id !== movie.id && (
        m.genre === movie.genre ||
        m.tags.some(tag => movie.tags.includes(tag))
      )
    ).sort((a, b) => b.rating - a.rating).slice(0, 10);
    setRecommendations(similar);
    setActiveMood(null);
    handleNavigate('recommendations');
  }, [handleNavigate]);

  // Get similar movies for modal
  const getSimilarMovies = (movie) => {
    if (!movie) return [];
    return movies.filter(m =>
      m.id !== movie.id && (
        m.genre === movie.genre ||
        m.tags.some(tag => movie.tags.includes(tag))
      )
    ).sort((a, b) => b.rating - a.rating);
  };

  // Mood-based recommendations
  const handleMoodSelect = useCallback((moodId) => {
    setActiveMood(moodId);
    const mood = moods.find(m => m.id === moodId);
    if (mood) {
      const moodMovies = movies.filter(m =>
        mood.genres.includes(m.genre) ||
        m.tags.some(tag => mood.tags.includes(tag))
      ).sort((a, b) => b.rating - a.rating);
      setRecommendations(moodMovies);
    }
  }, []);

  return (
    <div className="app">
      {/* Scroll Progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      {/* Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        watchlistCount={watchlist.length}
        onRandomMovie={handleRandomMovie}
      />

      {/* Hero */}
      <HeroSection onNavigate={handleNavigate} onSearch={handleSearch} />

      {/* Trending */}
      <TrendingCarousel
        movies={movies}
        onViewDetails={handleViewDetails}
        onAddToWatchlist={handleToggleWatchlist}
        onRecommendSimilar={handleRecommendSimilar}
        watchlist={watchlist}
      />

      {/* Explore Section */}
      <section className="explore-section" id="explore">
        <div className="explore-section__header">
          <h2 className="explore-section__title">
            <span className="explore-section__title-icon">🎥</span>
            Explore Movies
          </h2>
          <p className="explore-section__subtitle">Browse our entire collection of handpicked films</p>
        </div>

        <SearchBar onSearch={handleSearch} searchQuery={searchQuery} />

        <div id="genres">
          <GenreFilter
            genres={genres}
            activeGenre={activeGenre}
            onGenreSelect={handleGenreSelect}
          />
        </div>

        <MovieGrid
          movies={filteredMovies}
          onViewDetails={handleViewDetails}
          onAddToWatchlist={handleToggleWatchlist}
          onRecommendSimilar={handleRecommendSimilar}
          watchlist={watchlist}
        />
      </section>

      {/* Recommendations */}
      <RecommendationPanel
        movies={movies}
        recommendations={recommendations}
        activeMood={activeMood}
        onMoodSelect={handleMoodSelect}
        onViewDetails={handleViewDetails}
        onAddToWatchlist={handleToggleWatchlist}
        onRecommendSimilar={handleRecommendSimilar}
        watchlist={watchlist}
      />

      {/* Watchlist */}
      <Watchlist
        watchlist={watchlist}
        onViewDetails={handleViewDetails}
        onAddToWatchlist={handleToggleWatchlist}
        onRecommendSimilar={handleRecommendSimilar}
      />

      {/* Footer */}
      <Footer />

      {/* Movie Details Modal */}
      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onAddToWatchlist={handleToggleWatchlist}
          isInWatchlist={watchlist.some(m => m.id === selectedMovie.id)}
          similarMovies={getSimilarMovies(selectedMovie)}
          onViewDetails={handleViewDetails}
        />
      )}
    </div>
  );
}

export default App;
