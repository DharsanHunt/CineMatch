import MovieCard from './MovieCard';
import { moods } from '../data/genres';

function RecommendationPanel({ movies, recommendations, activeMood, onMoodSelect, onViewDetails, onAddToWatchlist, onRecommendSimilar, watchlist }) {
  return (
    <section className="recommendation-panel" id="recommendations">
      <div className="recommendation-panel__header">
        <h2 className="recommendation-panel__title">
          <span className="recommendation-panel__title-icon">✨</span>
          Recommended For You
        </h2>
        <p className="recommendation-panel__subtitle">
          Tell us your mood and we'll find the perfect movie
        </p>
      </div>

      <div className="recommendation-panel__moods">
        {moods.map((mood) => (
          <button
            key={mood.id}
            className={`recommendation-panel__mood-btn ${activeMood === mood.id ? 'recommendation-panel__mood-btn--active' : ''}`}
            onClick={() => onMoodSelect(mood.id)}
          >
            <span className="recommendation-panel__mood-emoji">{mood.emoji}</span>
            <span className="recommendation-panel__mood-label">{mood.label}</span>
          </button>
        ))}
      </div>

      {recommendations.length > 0 ? (
        <div className="recommendation-panel__grid">
          {recommendations.map((movie, index) => (
            <div key={movie.id} className="recommendation-panel__item" style={{ animationDelay: `${index * 0.08}s` }}>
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
      ) : (
        <div className="recommendation-panel__empty">
          <div className="recommendation-panel__empty-icon">🎭</div>
          <h3>Select a mood to get started</h3>
          <p>Click on one of the mood buttons above to get personalized recommendations</p>
        </div>
      )}
    </section>
  );
}

export default RecommendationPanel;
