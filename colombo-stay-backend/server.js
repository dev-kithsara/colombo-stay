require('dotenv').config();                              // ✅ Load env variables
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');              // ✅ MongoDB connection
const boardingRoutes = require('./routes/boardingRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// ✅ Middlewares
app.use(cors());                                         // ✅ CORS enabled
app.use(express.json());                                 // ✅ JSON body parser

// ✅ Connect Database
connectDB();

const PORT = process.env.PORT || 5000;

// ✅ Routes
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

// ✅ Mount boarding routes at /api/boardings
app.use('/api/boardings', boardingRoutes);
app.use('/api/auth', authRoutes);

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
