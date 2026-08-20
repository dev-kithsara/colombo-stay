import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const steps = [
  {
    icon: '🔍',
    title: 'Search Your Area',
    desc: 'Enter your preferred Colombo area, set your budget and room type (Gents / Ladies / Both) to find the best matches.',
  },
  {
    icon: '🏠',
    title: 'Browse Listings',
    desc: 'View detailed listings with photos, amenities, price, and contact info. Filter and sort to narrow down your choices.',
  },
  {
    icon: '📞',
    title: 'Contact the Owner',
    desc: 'Call or WhatsApp the landlord directly from the listing. No middlemen — connect safely and fast.',
  },
  {
    icon: '✅',
    title: 'Move In!',
    desc: 'Visit the boarding house, confirm the details, and move into your new home. It\'s that simple!',
  },
];

export default function HowItWorks() {
  return (
    <div className="cartoon-app">
      <Navbar />
      <section className="cartoon-page-surface px-4">
        <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">How ColomboStay Works</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Finding a safe, affordable boarding house in Colombo has never been easier.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="cartoon-process-card bg-white rounded-2xl shadow-md p-8 flex gap-5 items-start border border-gray-100 hover:shadow-lg transition">
              <span className="text-5xl">{step.icon}</span>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  <span className="cartoon-process-number text-blue-600 mr-2">Step {i + 1}.</span>{step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
