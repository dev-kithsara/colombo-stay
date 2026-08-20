const mongoose = require('mongoose');

const boardingSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true 
  },
  location: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  type: { 
    type: String, 
    enum: ['Gents', 'Ladies', 'Both'],
    required: true
  },
  amenities: [String],
  phone: String,
  description: String,
  image: String,
  status: { type: String, enum: ['active', 'hidden'], default: 'active' },
}, { timestamps: true });

module.exports = mongoose.model('Boarding', boardingSchema);
