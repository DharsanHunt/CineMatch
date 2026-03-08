import { useState, useRef, useEffect } from 'react';

function SearchBar({ onSearch, searchQuery }) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  return (
    <div className={`search-bar ${focused ? 'search-bar--focused' : ''}`}>
      <div className="search-bar__icon">🔍</div>
      <input
        ref={inputRef}
        className="search-bar__input"
        type="text"
        placeholder="Search movies by title, genre, or keyword..."
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {searchQuery && (
        <button className="search-bar__clear" onClick={() => onSearch('')}>
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
