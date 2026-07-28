import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorFallback from './components/ErrorFallback';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import MoviesPage from './pages/MoviesPage';
import ContactUsPage from './pages/ContactUsPage';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
      <Navbar />
      <div className="flex-1 pt-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="*" element={<ErrorFallback message="Page not found." />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
