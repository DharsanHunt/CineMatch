function GenreFilter({ genres, activeGenre, onGenreSelect }) {
  return (
    <div className="genre-filter">
      <div className="genre-filter__header">
        <h2 className="genre-filter__title">Browse by Genre</h2>
        <p className="genre-filter__subtitle">Find your perfect movie by category</p>
      </div>
      <div className="genre-filter__chips">
        <button
          className={`genre-filter__chip ${activeGenre === 'All' ? 'genre-filter__chip--active' : ''}`}
          onClick={() => onGenreSelect('All')}
        >
          <span className="genre-filter__chip-icon">🎬</span>
          <span>All</span>
        </button>
        {genres.map((genre) => (
          <button
            key={genre.id}
            className={`genre-filter__chip ${activeGenre === genre.name ? 'genre-filter__chip--active' : ''}`}
            onClick={() => onGenreSelect(genre.name)}
            style={activeGenre === genre.name ? { borderColor: genre.color, boxShadow: `0 0 20px ${genre.color}40` } : {}}
          >
            <span className="genre-filter__chip-icon">{genre.icon}</span>
            <span>{genre.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default GenreFilter;
