require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const boardingRoutes = require('./routes/boardingRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'ColomboStay API is running' });
});

app.use('/api/boardings', boardingRoutes);
app.use('/api/auth', authRoutes);

if (require.main === module) {
  const port = process.env.PORT || 5000;
  connectDB()
    .then(() => app.listen(port, () => console.log(`Server running on http://localhost:${port}`)))
    .catch(() => process.exit(1));
} else {
  connectDB().catch((error) => console.error('Serverless database initialization failed:', error.message));
}

module.exports = app;
