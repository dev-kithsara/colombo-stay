require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const boardingRoutes = require('./routes/boardingRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Serverless requests must wait for the shared MongoDB connection before routes query models.
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch {
    res.status(503).json({ success: false, message: 'Database is temporarily unavailable. Please try again.' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'ColomboStay API is running' });
});

app.use('/api/boardings', boardingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

if (require.main === module) {
  const port = process.env.PORT || 5000;
  connectDB()
    .then(() => app.listen(port, () => console.log(`Server running on http://localhost:${port}`)))
    .catch(() => process.exit(1));
} else {
  connectDB().catch((error) => console.error('Serverless database initialization failed:', error.message));
}

module.exports = app;
