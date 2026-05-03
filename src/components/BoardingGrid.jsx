import React from 'react';
import BoardingCard from './BoardingCard';

const BoardingGrid = ({ houses }) => {
  return (
    <section className="listings-section" id="listings">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Available Listings</h2>
            <p style={{ color: '#64748b' }}>Discover hand-picked boarding houses just for you.</p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {/* Filter buttons could go here */}
            <select style={{ padding: '8px 15px', borderRadius: '10px', border: '1px solid #e2e8f0', outline: 'none' }}>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>
        
        <div className="listings-grid">
          {houses.length > 0 ? (
            houses.map(house => (
              <BoardingCard key={house.id} house={house} />
            ))
          ) : (
            <div style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '50px' }}>
              <h3>No boarding houses found for this location.</h3>
              <p>Try searching for a different area in Colombo.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BoardingGrid;
