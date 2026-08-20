require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

async function bootstrapAdmin() {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'ColomboStay Admin' } = process.env;
  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
  }

  await mongoose.connect(MONGODB_URI);
  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    existing.name = ADMIN_NAME;
    existing.role = 'admin';
    existing.password = ADMIN_PASSWORD;
    await existing.save();
    console.log(`Updated admin account: ${ADMIN_EMAIL}`);
  } else {
    await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' });
    console.log(`Created admin account: ${ADMIN_EMAIL}`);
  }
  await mongoose.disconnect();
}

bootstrapAdmin().catch((error) => { console.error(error.message); process.exit(1); });
