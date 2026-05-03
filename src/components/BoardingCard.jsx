import React from 'react';

const BoardingCard = ({ house }) => {
  return (
    <div className="card">
      <img src={house.image} alt={house.title} className="card-img" />
      <div className="card-content">
        <span className="card-tag">{house.type}</span>
        <div className="card-price">
          Rs. {house.price} <span>/ month</span>
        </div>
        <h3 className="card-title">{house.title}</h3>
        <div className="card-location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          {house.location}
        </div>
        <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '10px' }}>{house.distance}</p>
      </div>
    </div>
  );
};

export default BoardingCard;
