import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getMovie, getPopular, getTopRated, getNowPlaying, getUpcoming } from '../services/tmdb';
import { useHistory } from '../hooks/useHistory';
import MovieSearch from '../components/MovieSearch';
import MovieCard from '../components/MovieCard';
import MovieRow from '../components/MovieRow';
import RecommendationsPanel from '../components/RecommendationsPanel';
import Loader from '../components/Loader';
import ShapeGrid from '../components/ShapeGrid';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const { history, addToHistory, clearHistory } = useHistory();

  const movieId = searchParams.get('movie');

  const goToMovie = useCallback((id) => {
    setSearchParams({ movie: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [setSearchParams]);

  useEffect(() => {
    if (!movieId) {
      setMovie(null);
      setLoading(false);
      setError('');
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError('');
    getMovie(movieId)
      .then((data) => {
        if (cancelled) return;
        setMovie(data);
        addToHistory({
          id: data.id,
          title: data.title,
          poster_path: data.poster_path,
          vote_average: data.vote_average,
          release_date: data.release_date,
        });
      })
      .catch(() => {
        if (!cancelled) setError('Failed to load movie details.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [movieId]);

  useEffect(() => {
    if (!import.meta.env.VITE_TMDB_API_KEY) {
      setError('TMDB API key not found. Create a .env file with VITE_TMDB_API_KEY=your_key');
      return;
    }
    Promise.all([
      getPopular().then(setPopular).catch(() => {}),
      getTopRated().then(setTopRated).catch(() => {}),
      getNowPlaying().then(setNowPlaying).catch(() => {}),
      getUpcoming().then(setUpcoming).catch(() => {}),
    ]);
  }, []);

  const heroMovie = popular[0];

  return (
    <div>
      {/* Hero Section — only when no movie selected */}
      {!movieId && !loading && heroMovie && (
        <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
          <div className="absolute inset-0">
            <ShapeGrid
              direction="diagonal"
              speed={0.5}
              borderColor="rgba(229, 9, 20, 0.15)"
              hoverFillColor="rgba(229, 9, 20, 0.08)"
              squareSize={50}
              shape="square"
              hoverTrailAmount={5}
            />
          </div>
          <div className="hero-glow bg-netflix -top-40 -left-40" />
          <div className="hero-glow bg-prime -bottom-40 -right-40" />

          <img
            src={`https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />

          <div className="absolute bottom-16 left-4 right-4 max-w-7xl mx-auto">
            <div className="max-w-2xl animate-fade-in-up">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-netflix text-white rounded-full mb-4">
                Featured Movie
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-3 leading-tight">
                {heroMovie.title}
              </h1>
              <p className="text-[#b3b3b3] text-sm md:text-base line-clamp-2 mb-5 max-w-xl">
                {heroMovie.overview}
              </p>
              <div className="flex items-center gap-4">
                <button
                  className="px-6 py-3 bg-netflix text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg shadow-netflix/30 cursor-pointer text-sm"
                  onClick={() => goToMovie(heroMovie.id)}
                >
                  View Details
                </button>
                <div className="flex items-center gap-1.5 text-sm text-[#b3b3b3]">
                  <span className="text-yellow-500">&#9733;</span>
                  {heroMovie.vote_average?.toFixed(1)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {!movieId && (
          <div className="mb-10 text-center pt-4">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-tight">
              Discover <span className="text-netflix">Movies</span>
            </h1>
            <p className="text-[#808080] mt-2 text-sm max-w-md mx-auto">
              Search any movie and get recommendations based on genre, cast, and ratings
            </p>
          </div>
        )}

        {!movieId && <MovieSearch onSelect={goToMovie} />}

        {error && (
          <div className="mt-6 p-4 glass rounded-xl text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {loading && <Loader text="Loading movie details..." />}

        {!loading && movie && movieId && (
          <div className="mt-8">
            <MovieCard movie={movie} />
            <RecommendationsPanel movie={movie} onSelect={goToMovie} />
          </div>
        )}

        {!loading && !movieId && (
          <div className="mt-12 space-y-12">
            {history.length > 0 && (
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-heading font-bold text-white">Recently Viewed</h2>
                  <button
                    onClick={clearHistory}
                    className="text-xs text-[#808080] hover:text-white transition-colors duration-300 cursor-pointer bg-transparent border-none"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {history.map((m) => (
                    <button
                      key={m.id}
                      className="flex-shrink-0 w-32 text-left group cursor-pointer"
                      onClick={() => goToMovie(m.id)}
                    >
                      <div className="aspect-[2/3] rounded-xl overflow-hidden shadow-lg border border-white/[0.06] bg-white/5 transition-all duration-500 group-hover:border-netflix/50 group-hover:shadow-2xl group-hover:shadow-netflix/10 group-hover:scale-[1.02]">
                        {m.poster_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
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
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            <MovieRow title="Popular" movies={popular} onSelect={goToMovie} />
            <MovieRow title="Top Rated" movies={topRated} onSelect={goToMovie} />
            <MovieRow title="Now Playing" movies={nowPlaying} onSelect={goToMovie} />
            <MovieRow title="Upcoming" movies={upcoming} onSelect={goToMovie} />
          </div>
        )}
      </div>
    </div>
  );
}
