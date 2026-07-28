import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPopular, getTopRated, getNowPlaying, getUpcoming } from '../services/tmdb';
import MovieRow from '../components/MovieRow';
import Loader from '../components/Loader';

const categories = [
  { key: 'popular', label: 'Popular', fn: getPopular },
  { key: 'topRated', label: 'Top Rated', fn: getTopRated },
  { key: 'nowPlaying', label: 'Now Playing', fn: getNowPlaying },
  { key: 'upcoming', label: 'Upcoming', fn: getUpcoming },
];

export default function MoviesPage() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all(
      categories.map(async (cat) => {
        try {
          const results = await cat.fn();
          return { key: cat.key, results };
        } catch {
          return { key: cat.key, results: [] };
        }
      })
    ).then((entries) => {
      const map = {};
      entries.forEach((e) => { map[e.key] = e.results; });
      setData(map);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader text="Loading movies..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12 animate-fade-in-up">
      <h1 className="text-4xl font-heading font-bold text-white">Browse Movies</h1>
      {categories.map((cat) => (
        <MovieRow
          key={cat.key}
          title={cat.label}
          movies={data[cat.key] || []}
          onSelect={(id) => navigate(`/?movie=${id}`)}
        />
      ))}
    </div>
  );
}
