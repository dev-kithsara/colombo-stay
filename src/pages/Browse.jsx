import React from 'react';
import Navbar from '../components/Navbar';
import BoardingGrid from '../components/BoardingGrid';
import BoardingModal from '../components/BoardingModal';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/api';

export default function Browse() {
  const [houses, setHouses] = useState([]);
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/boardings`)
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data)) setHouses(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="cartoon-app">
      <Navbar />
      <section className="cartoon-page-banner">
        <div className="cartoon-page-banner-inner">
          <h1 className="text-3xl font-bold text-gray-800">Browse All Listings</h1>
          <p className="text-gray-500 mt-1">Find your perfect boarding house in Sri Lanka</p>
        </div>
      </section>
      {loading ? (
        <div className="cartoon-loading flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
        </div>
      ) : (
        <BoardingGrid houses={houses} onCardClick={setSelectedHouse} />
      )}
      <Footer />
      <BoardingModal
        house={selectedHouse}
        isOpen={!!selectedHouse}
        onClose={() => setSelectedHouse(null)}
      />
    </div>
  );
}
