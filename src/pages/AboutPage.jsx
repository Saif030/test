export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 animate-fade-in-up">
      <h1 className="text-4xl font-heading font-bold text-white mb-8">About</h1>
      <div className="space-y-5 text-[#b3b3b3] leading-relaxed">
        <p>
          Movie Recommender helps you discover films you'll love. Search any movie and instantly get
          recommendations based on similar genres, cast, and audience ratings — powered by the TMDB
          API.
        </p>
        <p>
          Browse trending, top-rated, now-playing, and upcoming titles right from the home page.
          Click any movie to dive into its details and explore even more recommendations.
        </p>
        <h2 className="text-2xl font-heading font-semibold text-white mt-10 mb-4">How it works</h2>
        <div className="grid gap-4">
          {[
            { num: '01', title: 'Search', desc: 'type a movie name and pick from live results' },
            { num: '02', title: 'Explore', desc: 'view poster, genres, cast, rating, and runtime' },
            { num: '03', title: 'Discover', desc: 'switch between Similar, Recommended, and More by Genre' },
          ].map(({ num, title, desc }) => (
            <div
              key={num}
              className="glass-card rounded-xl p-5 flex items-start gap-4 hover:bg-white/[0.08] transition-all duration-300"
            >
              <span className="text-netflix text-2xl font-heading font-bold shrink-0">{num}</span>
              <div>
                <h3 className="font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-[#808080]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-[#808080]">
          Data provided by{' '}
          <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="text-netflix no-underline hover:text-white transition-colors duration-300">
            TMDB
          </a>.
        </p>
      </div>
    </div>
  );
}
