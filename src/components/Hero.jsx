import React from 'react';

const Hero = ({ onSearch }) => {
  return (
    <section className="hero" id="home">
      <h1>Find Your Perfect Home in <span>Colombo</span></h1>
      <p>Helping students and workers from across the country find safe, affordable, and high-quality boarding houses in the heart of the city.</p>
      
      <div className="search-box">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Where in Colombo? (e.g. Borella, Bambalapitiya...)" 
          onChange={(e) => onSearch(e.target.value)}
        />
        <button className="btn-primary">Search Now</button>
      </div>
    </section>
  );
};

export default Hero;
