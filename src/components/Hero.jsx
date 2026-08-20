import React, { useState } from 'react';
import { FaSearch, FaMapMarkerAlt, FaSlidersH } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const CITIES = [
  { label: 'Colombo 04',    query: 'Bambalapitiya' },
  { label: 'Borella',       query: 'Borella' },
  { label: 'Nugegoda',      query: 'Nugegoda' },
  { label: 'Rajagiriya',    query: 'Rajagiriya' },
  { label: 'Dehiwala',      query: 'Dehiwala' },
  { label: 'Colombo 07',    query: 'Colombo 07' },
];

const Hero = ({ onFilter }) => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ query: '', minPrice: '', maxPrice: '', type: 'All' });
  const [showAdvanced, setShowAdvanced] = useState(false);

  function update(next) {
    const updated = { ...filters, ...next };
    setFilters(updated);
    if (onFilter) onFilter(updated);
  }

  function handleSearch() {
    if (onFilter) onFilter(filters);
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleCity(query) {
    const updated = { ...filters, query };
    setFilters(updated);
    if (onFilter) onFilter(updated);
    setTimeout(() => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' }), 100);
  }

  return (
    <section
      className="cartoon-hero relative w-full min-h-screen bg-cover bg-center flex flex-col"
      style={{ backgroundImage: 'url(/images/hero.png)', backgroundAttachment: 'fixed' }}
      id="home"
    >
      {/* Overlay */}
      <div className="cartoon-hero-overlay absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/75" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-8 text-center">

        {/* Badge */}
        <div className="cartoon-hero-badge inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white/90 text-xs font-medium px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm">
          🇱🇰 &nbsp;Sri Lanka's #1 Boarding House Finder
        </div>

        {/* Heading — Sinhala key phrase only */}
        <h1 className="cartoon-hero-title text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-3 leading-tight tracking-tight max-w-4xl">
          Find Your Perfect{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            බෝඩිම
          </span>
          <br className="hidden sm:block" /> in Colombo
        </h1>

        {/* Subtitle */}
        <p className="cartoon-hero-copy text-base sm:text-lg text-gray-300 mb-10 max-w-2xl leading-relaxed">
          Browse verified boarding houses for Gents, Ladies & Couples across Colombo and Sri Lanka.
          Safe, affordable, and easy to find.
        </p>

        {/* Search Box */}
        <div className="w-full max-w-3xl">
          <div className="cartoon-search bg-white rounded-2xl shadow-2xl p-4">
            {/* Main row */}
            <div className="flex gap-3 mb-3">
              <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-xl px-4 bg-gray-50">
                <FaMapMarkerAlt className="text-blue-500 flex-shrink-0" />
                <input
                  type="text"
                  className="cartoon-search-input flex-1 py-3.5 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-sm sm:text-base"
                  placeholder="Search area or title... (Borella, Studio, Nugegoda)"
                  value={filters.query}
                  onChange={(e) => update({ query: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={handleSearch}
                className="cartoon-search-button bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition-all hover:shadow-lg hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
              >
                <FaSearch /> <span className="hidden sm:inline">Search</span>
              </button>
            </div>

            {/* Filters toggle */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="cartoon-filter-link flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-600 transition-colors ml-1 mb-1"
            >
              <FaSlidersH className="text-xs" />
              {showAdvanced ? 'Hide filters' : 'Advanced filters'}
            </button>

            {showAdvanced && (
              <div className="grid grid-cols-3 gap-3 mt-2 pt-3 border-t border-gray-100">
                <input
                  type="number" min="0"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-400 bg-gray-50"
                  placeholder="Min price (LKR)"
                  value={filters.minPrice}
                  onChange={(e) => update({ minPrice: e.target.value })}
                />
                <input
                  type="number" min="0"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-400 bg-gray-50"
                  placeholder="Max price (LKR)"
                  value={filters.maxPrice}
                  onChange={(e) => update({ maxPrice: e.target.value })}
                />
                <select
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-blue-400 bg-gray-50"
                  value={filters.type}
                  onChange={(e) => update({ type: e.target.value })}
                >
                  <option value="All">All Types</option>
                  <option value="Gents">Gents Only</option>
                  <option value="Ladies">Ladies Only</option>
                  <option value="Both">Gents & Ladies</option>
                </select>
              </div>
            )}
          </div>

          {/* Popular Areas */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <span className="text-gray-400 text-xs self-center">Popular:</span>
            {CITIES.map((c) => (
              <button
                key={c.query}
                onClick={() => handleCity(c.query)}
                className="cartoon-popular bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium px-3.5 py-1.5 rounded-full transition-all backdrop-blur-sm hover:border-white/40"
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="cartoon-stats relative z-10 w-full bg-black/30 backdrop-blur-md border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-5 grid grid-cols-3 text-center gap-4">
          {[
            { num: '500+', label: 'Active Listings' },
            { num: '12+',  label: 'Areas in Colombo' },
            { num: '1K+',  label: 'Happy Tenants' },
          ].map((s) => (
            <div key={s.label}>
              <p className="cartoon-stats-number text-xl sm:text-2xl font-extrabold text-blue-300">{s.num}</p>
              <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
