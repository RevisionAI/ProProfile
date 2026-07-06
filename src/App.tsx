import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import HomePage from './pages/HomePage';
import ExperiencePage from './pages/ExperiencePage';
import EducationPage from './pages/EducationPage';
import SkillsPage from './pages/SkillsPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import CaseStudyPage from './pages/CaseStudyPage';
import Footer from './components/Footer';
import VoiceAgentChat from './components/VoiceAgentChat';

function ConditionalVoiceChat() {
  const location = useLocation();
  // Hide voice chat on homepage since it's integrated into the page
  if (location.pathname === '/') {
    return null;
  }
  return <VoiceAgentChat />;
}

function AppContent() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const location = useLocation();

  // Detect touch device
  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouchDevice();
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    // Skip cursor tracking on touch devices
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    const handleMouseMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isTouchDevice]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-yellow-400 focus:text-black focus:font-bold focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Custom cursor - only on non-touch devices */}
      {!isTouchDevice && (
        <div ref={cursorRef} className="fixed w-8 h-8 pointer-events-none mix-blend-difference z-50 border-2 border-white rounded-full transform -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      )}

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 bg-black/80 backdrop-blur-sm" role="navigation" aria-label="Main navigation">
        <div className="max-w-[2000px] mx-auto">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Edward Hinson MBA
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                Home
              </Link>
              <Link to="/experience" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                Professional Experience
              </Link>
              <Link to="/education" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                Education
              </Link>
              <Link to="/skills" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                Skills
              </Link>
              <Link to="/portfolio" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                Portfolio
              </Link>
              <a href="/edward-h.pdf" download className="px-6 py-2 rounded-full border border-yellow-400/60 text-yellow-400 text-sm font-medium hover:bg-yellow-400/10 transition-colors">
                Download CV
              </a>
              <Link to="/contact" className="px-6 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-medium hover:opacity-90 transition-opacity">
                Let's Connect
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-yellow-400 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 space-y-4">
              <Link to="/" className="block text-sm font-medium hover:text-yellow-400 transition-colors py-2">
                Home
              </Link>
              <Link to="/experience" className="block text-sm font-medium hover:text-yellow-400 transition-colors py-2">
                Professional Experience
              </Link>
              <Link to="/education" className="block text-sm font-medium hover:text-yellow-400 transition-colors py-2">
                Education
              </Link>
              <Link to="/skills" className="block text-sm font-medium hover:text-yellow-400 transition-colors py-2">
                Skills
              </Link>
              <Link to="/portfolio" className="block text-sm font-medium hover:text-yellow-400 transition-colors py-2">
                Portfolio
              </Link>
              <a href="/edward-h.pdf" download className="block w-full text-center px-6 py-3 rounded-full border border-yellow-400/60 text-yellow-400 font-medium hover:bg-yellow-400/10 transition-colors mt-4">
                Download CV
              </a>
              <Link to="/contact" className="block w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-medium hover:opacity-90 transition-opacity mt-2">
                Let's Connect
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main id="main-content" className="flex-grow pt-24" role="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/case-study/:id" element={<CaseStudyPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
      <ConditionalVoiceChat />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;