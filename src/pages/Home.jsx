import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BoardingGrid from '../components/BoardingGrid';
import BoardingModal from '../components/BoardingModal';
import Footer from '../components/Footer';
import {
  FaShieldAlt, FaSearch, FaPhoneAlt, FaTag,
  FaStar, FaArrowRight, FaCheckCircle,
} from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

/* ── Data ── */
const AREAS = [
  { name: 'Bambalapitiya', sinhala: 'බම්බලපිටිය', img: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=500&q=80', count: '24+', query: 'Bambalapitiya' },
  { name: 'Nugegoda',      sinhala: 'නුගේගොඩ',     img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80', count: '18+', query: 'Nugegoda' },
  { name: 'Borella',       sinhala: 'බොරැල්ල',      img: 'https://images.unsplash.com/photo-1555854817-30e7f83eada6?w=500&q=80', count: '31+', query: 'Borella' },
  { name: 'Rajagiriya',    sinhala: 'රාජගිරිය',    img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&q=80', count: '15+', query: 'Rajagiriya' },
  { name: 'Dehiwala',      sinhala: 'දෙහිවල',       img: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=500&q=80', count: '22+', query: 'Dehiwala' },
  { name: 'Colombo 07',    sinhala: 'කොළඹ 07',      img: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=500&q=80', count: '12+', query: 'Colombo 07' },
];

const FEATURES = [
  { icon: <FaSearch className="text-2xl text-blue-500" />,   bg: 'bg-blue-50',   title: 'Easy Search',           desc: 'Find the perfect boarding house from 500+ listings across Colombo in seconds.' },
  { icon: <FaShieldAlt className="text-2xl text-green-500" />,bg: 'bg-green-50', title: 'Verified Listings',       desc: 'All listings are manually reviewed. Genuine addresses and real contact numbers only.' },
  { icon: <FaPhoneAlt className="text-2xl text-purple-500" />,bg: 'bg-purple-50',title: 'Direct Contact',          desc: 'No middlemen. Call or WhatsApp landlords directly from the listing page.' },
  { icon: <FaTag className="text-2xl text-orange-500" />,    bg: 'bg-orange-50', title: 'Free to Post',           desc: 'List your boarding house for free. No commission, no hidden charges.' },
];

const STEPS = [
  { num: 1, emoji: '🔍', title: 'Search your area',   desc: 'Enter your preferred Colombo area and set your budget and room type preference.' },
  { num: 2, emoji: '🏠', title: 'Browse listings',    desc: 'View photos, amenities, pricing, and owner details for each boarding house.' },
  { num: 3, emoji: '📞', title: 'Contact the owner',  desc: 'Call or WhatsApp the landlord directly — no registration required.' },
  { num: 4, emoji: '✅', title: 'Move in!',            desc: 'Visit, confirm, and settle into your new home. That\'s it!' },
];

const REVIEWS = [
  { name: 'Kasun Perera',         area: 'Colombo 07',  text: 'Found a great place within a week! The search filters made it so easy to narrow down options.', rating: 5, avatar: '👨‍💼' },
  { name: 'Dinesha Silva',        area: 'Nugegoda',    text: 'Clicked the WhatsApp button and spoke to the landlord in 30 seconds. Best platform in SL!',    rating: 5, avatar: '👩‍🎓' },
  { name: 'Amara Jayawardena',    area: 'Rajagiriya',  text: 'The "Ladies Only" filter helped me find a safe boarding house really quickly. Highly recommend!',rating: 5, avatar: '👩‍💻' },
];

export default function Home() {
  const navigate = useNavigate();
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [filters, setFilters]   = useState({ query: '', minPrice: '', maxPrice: '', type: 'All' });
  const [houses, setHouses]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const fetchBoardings = async () => {
    try {
      setLoading(true); setError(null);
      const res  = await fetch(`${API_BASE_URL}/boardings`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) setHouses(data.data);
      else throw new Error('Invalid response from server');
    } catch (err) {
      setError(err.message.includes('Failed to fetch')
        ? '❌ Backend server is not running. Please start it on port 5000.'
        : `❌ ${err.message}`);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchBoardings(); }, []);

  const filteredHouses = houses.filter((h) => {
    const q = filters.query.trim().toLowerCase();
    const matchQ   = !q || h.location?.toLowerCase().includes(q) || h.title?.toLowerCase().includes(q);
    const matchT   = filters.type === 'All' || h.type === filters.type;
    const price    = Number(String(h.price || 0).replace(/,/g, ''));
    const matchMin = !filters.minPrice || price >= Number(filters.minPrice);
    const matchMax = !filters.maxPrice || price <= Number(filters.maxPrice);
    return matchQ && matchT && matchMin && matchMax;
  });

  if (loading) return (
    <div className="flex items-center justify-center h-screen flex-col gap-3">
      <div className="animate-spin rounded-full h-14 w-14 border-4 border-blue-100 border-t-blue-600" />
      <p className="text-gray-400 text-sm">Loading listings...</p>
    </div>
  );

  if (error) return (
    <div className="flex items-center justify-center h-screen flex-col gap-4 px-4 text-center">
      <p className="text-4xl">⚠️</p>
      <p className="text-red-500 font-semibold">{error}</p>
      <button onClick={fetchBoardings} className="bg-blue-600 text-white px-6 py-2.5 rounded-full hover:bg-blue-700 transition text-sm font-medium">
        Try Again
      </button>
    </div>
  );

  return (
    <div className="cartoon-app min-h-screen bg-gray-50">
      <Navbar />

      {/* 1. Hero */}
      <Hero onFilter={setFilters} />

      {/* 2. Popular Areas */}
      <section className="cartoon-section py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide mb-1">Explore by Location</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Popular Areas in Colombo</h2>
            </div>
            <button
              onClick={() => navigate('/browse')}
              className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-semibold transition-colors"
            >
              View all areas <FaArrowRight className="text-xs" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {AREAS.map((area) => (
              <div
                key={area.name}
                onClick={() => {
                  setFilters(f => ({ ...f, query: area.query }));
                  document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cartoon-area-card group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="h-36 relative">
                  <img
                    src={area.img}
                    alt={area.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white font-bold text-sm truncate">{area.sinhala}</p>
                    <p className="text-blue-300 text-xs">{area.count} listings</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Listings */}
      <BoardingGrid houses={filteredHouses} onCardClick={setSelectedHouse} />

      {/* 4. Why ColomboStay */}
      <section className="cartoon-section py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide mb-2">Why ColomboStay?</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">
              Sri Lanka's Most Trusted <span className="text-blue-600">Boarding Finder</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
              Built for Sri Lankan students, workers, and landlords. Simple, safe, and free.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className={`cartoon-feature-card ${f.bg} rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2 text-base">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How it Works */}
      <section className="cartoon-section-alt py-20 px-4 bg-gradient-to-br from-blue-700 to-cyan-600">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">How It Works</h2>
            <p className="text-blue-100 text-sm">Find your boarding house in 4 simple steps</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className="cartoon-step-card bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center text-white relative"
              >
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-white/30 text-3xl font-light z-10">›</div>
                )}
                <div className="text-4xl mb-3">{step.emoji}</div>
                <div className="text-xs font-bold text-blue-200 uppercase tracking-wider mb-2">Step {step.num}</div>
                <h3 className="font-bold text-sm sm:text-base mb-2">{step.title}</h3>
                <p className="text-blue-100 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => { navigate('/browse'); }}
              className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm"
            >
              Start Searching Now →
            </button>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="cartoon-section-alt py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-wide mb-2">Reviews</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">What Our Users Say</h2>
            <p className="text-gray-500 text-sm">Real reviews from students and workers who found their home on ColomboStay</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {REVIEWS.map((r, i) => (
              <div key={i} className="cartoon-review-card bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.rating)].map((_, s) => <FaStar key={s} className="text-amber-400 text-sm" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="text-2xl">{r.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                    <p className="text-gray-400 text-xs flex items-center gap-1">
                      <FaCheckCircle className="text-green-500 text-xs" /> {r.area}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Dual CTA */}
      <section className="cartoon-section py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Find a room */}
          <div className="cartoon-cta-card bg-blue-50 border border-blue-100 rounded-2xl p-8">
            <p className="text-3xl mb-3">🔍</p>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Looking for a Boarding?</h3>
            <p className="text-gray-500 text-sm mb-5 leading-relaxed">
              Browse hundreds of verified boarding houses in Colombo. Filter by price, type, and area.
            </p>
            <button
              onClick={() => navigate('/browse')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-all hover:-translate-y-0.5"
            >
              Browse Listings →
            </button>
          </div>
          {/* List a room */}
          <div className="cartoon-cta-card bg-green-50 border border-green-100 rounded-2xl p-8">
            <p className="text-3xl mb-3">🏠</p>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Have a Room to Rent?</h3>
            <p className="text-gray-500 text-sm mb-5 leading-relaxed">
              List your boarding house for free in minutes. Reach thousands of tenants looking right now.
            </p>
            <button
              onClick={() => navigate('/post-ad')}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-all hover:-translate-y-0.5"
            >
              + Post Free Ad →
            </button>
          </div>
        </div>
      </section>

      <Footer />

      {/* Modal */}
      <BoardingModal
        house={selectedHouse}
        isOpen={!!selectedHouse}
        onClose={() => setSelectedHouse(null)}
      />
    </div>
  );
}
