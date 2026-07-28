export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#808080]">
        <p>&copy; {new Date().getFullYear()} MovieRecommender. Powered by TMDB.</p>
        <div className="flex gap-6">
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-300 no-underline text-[#808080]"
          >
            TMDB
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-300 no-underline text-[#808080]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
