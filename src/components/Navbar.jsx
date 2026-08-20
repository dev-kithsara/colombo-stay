import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/',             label: 'Home' },
    { path: '/browse',       label: 'Browse' },
    { path: '/how-it-works', label: 'How it Works' },
    { path: '/contact',      label: 'Contact' },
  ];

  return (
    <header
      className={`cartoon-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 flex-shrink-0 group">
            <span className="text-blue-600 group-hover:text-blue-700 font-extrabold text-2xl tracking-tight transition-colors">COLOMBO</span>
            <span className="text-cyan-500 group-hover:text-cyan-600 font-bold text-2xl transition-colors">බෝඩිම</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ path, label }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`cartoon-nav-link px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive(path)
                      ? 'cartoon-nav-link-active font-semibold'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/post-ad')}
              className="cartoon-cta bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
            >
              + Post Ad
            </button>
            <button onClick={() => navigate('/admin')} className="border border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-600 text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200">
              Sign In
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 bg-white">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 text-sm font-medium rounded-lg mb-1 ${
                  isActive(path) ? 'cartoon-nav-link-active' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {label}
              </Link>
            ))}
            <button
              onClick={() => { navigate('/post-ad'); setMenuOpen(false); }}
              className="w-full mt-2 bg-blue-600 text-white text-sm font-semibold py-2.5 rounded-full"
            >
              + Post Your Boarding House
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
