import { posterUrl } from '../services/tmdb';

export default function MovieCard({ movie }) {
  const poster = posterUrl(movie.poster_path);
  const year = movie.release_date?.slice(0, 4);
  const genres = movie.genres?.map((g) => g.name) ?? [];
  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;

  return (
    <div className="relative overflow-hidden rounded-2xl glass-card animate-fade-in-up">
      {backdrop && (
        <>
          <div className="absolute inset-0 opacity-25">
            <img src={backdrop} alt="" className="w-full h-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/40" />
        </>
      )}

      <div className="relative z-10 flex flex-col sm:flex-row gap-6 p-6">
        {poster && (
          <div className="shrink-0 group">
            <img
              src={poster}
              alt={movie.title}
              className="w-full sm:w-52 h-78 object-cover rounded-xl shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <h2 className="text-2xl font-heading font-bold text-white">
              {movie.title}{' '}
              {year && <span className="font-normal text-[#808080]">({year})</span>}
            </h2>

            {genres.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {genres.map((g) => (
                  <span
                    key={g}
                    className="px-3 py-1 bg-white/5 text-[#b3b3b3] text-xs font-medium rounded-full border border-white/10"
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-4 text-[#b3b3b3] text-sm leading-relaxed line-clamp-4">
              {movie.overview || 'No overview available.'}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-yellow-500 text-lg">&#9733;</span>
              <span className="font-bold text-white text-lg">
                {movie.vote_average?.toFixed(1)}
              </span>
              <span className="text-[#808080]">/10</span>
            </div>
            {movie.vote_count > 0 && (
              <span className="text-[#808080] text-sm">({movie.vote_count.toLocaleString()} votes)</span>
            )}
            <span className="text-[#808080] text-sm">
              {movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : ''}
            </span>
          </div>

          {movie.credits?.cast && movie.credits.cast.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-[#808080] uppercase tracking-widest mb-1.5">
                Cast
              </p>
              <div className="flex flex-wrap gap-2">
                {movie.credits.cast.slice(0, 6).map((p) => (
                  <span
                    key={p.id}
                    className="text-sm text-[#b3b3b3] bg-white/5 px-3 py-1 rounded-full border border-white/[0.06]"
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
