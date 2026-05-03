import React, { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BoardingGrid from './components/BoardingGrid';
import PostAd from './components/PostAd';
import { boardingHouses } from './data/boardingData';
import Footer from './components/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'postAd'
  
  const filteredHouses = boardingHouses.filter(house => 
    house.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    house.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Event handler for Post Ad button
  function handlePostAdClick() {
    setCurrentPage('postAd');
  }

  // Event handler to go back home
  function handleBackClick() {
    setCurrentPage('home');
  }

  return (
    <div className="App">
      <Navbar onPostAdClick={handlePostAdClick} />
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero onSearch={setSearchTerm} />
            <BoardingGrid houses={filteredHouses} />
          </>
        ) : (
          <PostAd onBack={handleBackClick} />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;