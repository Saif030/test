import { useState, useEffect, useRef } from 'react';
import { searchMovies } from '../services/tmdb';
import { posterUrl } from '../services/tmdb';

export default function MovieSearch({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [focused, setFocused] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSearched(false);
      return;
    }
    setSearched(false);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const movies = await searchMovies(trimmed);
        setResults(movies);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
        setSearched(true);
      }
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const showDropdown = focused && (results.length > 0 || (searched && query.trim()));

  return (
    <div className="w-full max-w-xl mx-auto relative" ref={wrapperRef}>
      <div className="relative group">
        <input
          className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-[#808080] focus:outline-none focus:border-netflix/50 focus:ring-2 focus:ring-netflix/20 text-base transition-all duration-300"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          autoFocus
        />
        {loading && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2">
            <span className="w-4 h-4 border-2 border-white/20 border-t-netflix rounded-full animate-spin block" />
          </span>
        )}
      </div>

      {showDropdown && (
        <ul className="absolute z-40 mt-2 w-full divide-y divide-white/[0.06] glass rounded-xl shadow-2xl shadow-black/50 max-h-96 overflow-y-auto animate-fade-in">
          {results.length > 0 ? (
            results.map((movie) => (
              <li key={movie.id}>
                <button
                  className="w-full text-left px-4 py-3 hover:bg-white/5 transition-all duration-200 flex items-center gap-3 cursor-pointer"
                  onClick={() => {
                    onSelect(movie.id);
                    setResults([]);
                    setQuery('');
                    setFocused(false);
                  }}
                >
                  {movie.poster_path && (
                    <img
                      src={posterUrl(movie.poster_path)}
                      alt=""
                      className="w-10 h-15 rounded object-cover shadow-lg"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-white truncate">
                      {movie.title}{' '}
                      <span className="text-[#808080] text-sm font-normal">
                        ({movie.release_date?.slice(0, 4)})
                      </span>
                    </p>
                    <p className="text-sm text-[#808080]">
                      <span className="text-yellow-500">&#9733;</span> {movie.vote_average?.toFixed(1)}
                    </p>
                  </div>
                </button>
              </li>
            ))
          ) : (
            <li className="px-4 py-6 text-center text-[#808080] text-sm">
              No movies found for &ldquo;{query}&rdquo;
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
