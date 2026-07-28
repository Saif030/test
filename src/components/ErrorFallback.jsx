import { Link } from 'react-router-dom';

export default function ErrorFallback({ message = 'Something went wrong.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
      <span className="text-5xl">&#9888;</span>
      <h2 className="text-xl font-heading font-bold text-white">Oops!</h2>
      <p className="text-[#808080] text-sm max-w-md text-center">{message}</p>
      <Link
        to="/"
        className="px-5 py-2.5 bg-netflix text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg shadow-netflix/20 no-underline"
      >
        Back to Home
      </Link>
    </div>
  );
}
