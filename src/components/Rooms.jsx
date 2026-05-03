import React from "react";
import "./Rooms.css"; // ✅ meka use karanna

function Rooms() {
  return (
     
    <div className="rooms-page">
      <h1>Available Boarding Rooms 🏠</h1>

      <div className="room-list">

        <div className="room-card">
          <h3>Single Room - Pettah</h3>
          <p>💰 Rs. 8000 / month</p>
          <p>📍 Near bus stand</p>
          <button>View Details</button>
        </div>

        <div className="room-card">
          <h3>Shared Room - Maradana</h3>
          <p>💰 Rs. 5000 / month</p>
          <p>📍 Walking distance to railway</p>
          <button>View Details</button>
        </div>

        <div className="room-card">
          <h3>Annex - Borella</h3>
          <p>💰 Rs. 12000 / month</p>
          <p>📍 Calm environment</p>
          <button>View Details</button>
        </div>

      </div>
    </div>
  );
}

export default Rooms;