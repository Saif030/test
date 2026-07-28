import { posterUrl } from '../services/tmdb';

export default function MovieRow({ title, movies, onSelect }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="animate-fade-in-up">
      <h2 className="text-xl font-heading font-bold text-white mb-5">{title}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {movies.map((m, i) => (
          <button
            key={m.id}
            className="flex-shrink-0 w-40 text-left group cursor-pointer"
            onClick={() => onSelect(m.id)}
            style={{ animationDelay: `${i * 50}ms` }}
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
    </section>
  );
}
