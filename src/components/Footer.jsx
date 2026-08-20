import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

const QUICK_LINKS = [
  { to: '/',             label: 'Home' },
  { to: '/browse',       label: 'Browse Listings' },
  { to: '/how-it-works', label: 'How it Works' },
  { to: '/contact',      label: 'Contact Us' },
  { to: '/post-ad',      label: 'Post Your Boarding' },
];

const AREAS = [
  'Colombo 03', 'Colombo 04', 'Colombo 07', 'Borella',
  'Nugegoda', 'Rajagiriya', 'Dehiwala', 'Maharagama',
  'Wellawatte', 'Maradana', 'Pettah', 'Kirulapone',
];

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <footer className="cartoon-footer bg-slate-900 text-gray-400">

      {/* CTA Banner */}
      <div className="cartoon-footer-banner bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Have a boarding house to rent?
          </h2>
          <p className="text-blue-100 mb-7 text-sm sm:text-base">
            List your property for free and reach thousands of potential tenants across Sri Lanka.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate('/post-ad')}
              className="cartoon-footer-action cartoon-footer-action-primary bg-white text-blue-600 font-bold px-7 py-3 rounded-full hover:bg-blue-50 transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm"
            >
              + Post Free Ad
            </button>
            <button
              onClick={() => navigate('/browse')}
              className="cartoon-footer-action cartoon-footer-action-secondary border-2 border-white/50 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-all text-sm"
            >
              Browse Listings
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-1.5 mb-4">
            <span className="text-white font-extrabold text-2xl tracking-tight">COLOMBO</span>
            <span className="text-blue-400 font-bold text-2xl">බෝඩිම</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-5">
            Sri Lanka's trusted platform for finding safe, affordable boarding houses.
            Helping students and workers find their perfect home since 2024.
          </p>
          {/* Social links */}
          <div className="flex gap-3">
            {[
              { icon: <FaFacebook />,  color: 'hover:bg-blue-600',  href: '#' },
              { icon: <FaInstagram />, color: 'hover:bg-pink-600',  href: '#' },
              { icon: <FaWhatsapp />,  color: 'hover:bg-green-600', href: 'https://wa.me/94771234567' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-9 h-9 rounded-full bg-slate-800 ${s.color} flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Quick Links</h3>
          <ul className="space-y-2.5">
            {QUICK_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="text-blue-600 group-hover:translate-x-1 transition-transform">›</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Areas */}
        <div>
          <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Popular Areas</h3>
          <div className="flex flex-wrap gap-2">
            {AREAS.map((area) => (
              <Link
                key={area}
                to={`/browse?q=${area}`}
                className="text-xs bg-slate-800 hover:bg-blue-900/50 hover:text-blue-300 text-gray-400 px-3 py-1.5 rounded-full transition-all duration-200 border border-slate-700 hover:border-blue-700"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Contact</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm">
              <FaMapMarkerAlt className="text-blue-500 mt-0.5 flex-shrink-0" />
              <span>Colombo, Sri Lanka 🇱🇰</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <FaPhone className="text-green-500 flex-shrink-0" />
              <span>+94 77 123 4567</span>
            </li>
            <li className="flex items-center gap-3 text-sm">
              <FaEnvelope className="text-yellow-500 flex-shrink-0" />
              <span>info@colombostay.lk</span>
            </li>
          </ul>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/94771234567?text=Hi, I found you on ColomboStay!"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center gap-2 bg-green-600/20 hover:bg-green-600/30 border border-green-700/40 text-green-400 hover:text-green-300 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group"
          >
            <FaWhatsapp className="text-lg group-hover:scale-110 transition-transform" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500 flex items-center gap-1">
            © {year} Colombo බෝඩිම. Made with <FaHeart className="text-red-500 text-xs" /> in Sri Lanka.
          </p>
          <div className="flex gap-5 text-xs text-gray-500">
            <Link to="#" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-gray-300 transition-colors">Terms of Use</Link>
            <Link to="#" className="hover:text-gray-300 transition-colors">Help Center</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
