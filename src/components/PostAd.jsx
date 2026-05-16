import React, { useState } from 'react';
import './PostAd.css';

export default function PostAd({ onBack }) {
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    rooms: '',
    description: '',
    contact: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(`Boarding house posted: ${formData.title}`);
    // Here you'd send data to your backend
    setFormData({ title: '', location: '', price: '', rooms: '', description: '', contact: '' });
  }

  return (
    <div className="post-ad-container">
      <div className="post-ad-card">
        <button onClick={onBack} className="back-btn">← Back</button>
        <h1>Post Your Boarding House</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input 
              type="text" 
              name="title" 
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Lakeview Boarding"
              required 
            />
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input 
              type="text" 
              name="location" 
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Colombo 7"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price (LKR) *</label>
              <input 
                type="number" 
                name="price" 
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 35000"
                required 
              />
            </div>
            <div className="form-group">
              <label>Rooms Available *</label>
              <input 
                type="number" 
                name="rooms" 
                value={formData.rooms}
                onChange={handleChange}
                placeholder="e.g., 5"
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell us more about your boarding house..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Contact Number *</label>
            <input 
              type="tel" 
              name="contact" 
              value={formData.contact}
              onChange={handleChange}
              placeholder="e.g., 071-1234567"
              required 
            />
          </div>

          <button type="submit" className="btn-submit">Post Boarding House</button>
        </form>
      </div>
    </div>
  );
}