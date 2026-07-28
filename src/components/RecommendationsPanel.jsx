import { useState, useEffect } from 'react';
import {
  getSimilarMovies,
  getRecommendations,
  discoverByGenre,
} from '../services/tmdb';
import { posterUrl } from '../services/tmdb';

const TABS = [
  { key: 'similar', label: 'Similar' },
  { key: 'recommended', label: 'Recommended' },
  { key: 'genre', label: 'More by Genre' },
];

export default function RecommendationsPanel({ movie, onSelect }) {
  const [activeTab, setActiveTab] = useState('similar');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!movie) return;
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        let results = [];
        if (activeTab === 'similar') {
          results = await getSimilarMovies(movie.id);
        } else if (activeTab === 'recommended') {
          results = await getRecommendations(movie.id);
        } else if (activeTab === 'genre' && movie.genres?.length) {
          const genreId = movie.genres[0].id;
          results = await discoverByGenre(genreId);
          results = results.filter((m) => m.id !== movie.id);
        }
        if (!cancelled) setMovies(results.slice(0, 12));
      } catch {
        if (!cancelled) setMovies([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [movie, activeTab]);

  if (!movie) return null;

  return (
    <div className="mt-12 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Recommendations</h2>
          <p className="text-sm text-[#808080] mt-0.5">Based on {movie.title}</p>
        </div>
      </div>

      <div className="flex gap-1 mb-6 border-b border-white/[0.06]">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all duration-300 cursor-pointer ${
              activeTab === tab.key
                ? 'bg-netflix text-white shadow-lg shadow-netflix/20'
                : 'text-[#808080] hover:text-white hover:bg-white/5'
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 border-[3px] border-white/10 rounded-full" />
            <div className="absolute inset-0 border-[3px] border-transparent border-t-netflix rounded-full animate-spin" />
          </div>
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center py-16 text-[#808080] text-sm">No recommendations found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {movies.map((m, i) => (
            <button
              key={m.id}
              className="text-left group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
              onClick={() => onSelect(m.id)}
            >
              <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-lg border border-white/[0.06] bg-white/5 transition-all duration-500 group-hover:border-netflix/50 group-hover:shadow-2xl group-hover:shadow-netflix/10 group-hover:scale-[1.02]">
                {posterUrl(m.poster_path) ? (
                  <img
                    src={posterUrl(m.poster_path)}
                    alt={m.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#808080] text-xs p-2 text-center">
                    No poster
                  </div>
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-[#e4e4e7] truncate group-hover:text-white transition-colors duration-300">
                {m.title}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#808080] mt-0.5">
                <span className="text-yellow-500">&#9733;</span>
                {m.vote_average?.toFixed(1)}
                {m.release_date && (
                  <span className="text-[#808080]">({m.release_date.slice(0, 4)})</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
