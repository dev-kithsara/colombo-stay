const Boarding = require('../models/Boarding');
const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    const [totalListings, activeListings, hiddenListings, adminUsers, recentListings] = await Promise.all([
      Boarding.countDocuments(),
      Boarding.countDocuments({ status: { $ne: 'hidden' } }),
      Boarding.countDocuments({ status: 'hidden' }),
      User.countDocuments({ role: 'admin', isActive: { $ne: false } }),
      Boarding.find().sort({ updatedAt: -1 }).limit(5).select('title location price status updatedAt')
    ]);

    res.json({ success: true, data: { totalListings, activeListings, hiddenListings, adminUsers, recentListings } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not load admin dashboard', error: error.message });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find().select('name email role isActive createdAt updatedAt').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not load admin users', error: error.message });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    if (password.length < 8) return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });

    const user = await User.create({ name, email, password, role: 'admin' });
    res.status(201).json({ success: true, data: { _id: user._id, name: user.name, email: user.email, role: user.role, isActive: user.isActive, createdAt: user.createdAt } });
  } catch (error) {
    const message = error.code === 11000 ? 'An account with this email already exists' : 'Could not create admin account';
    res.status(400).json({ success: false, message, error: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('+password');
    if (!user) return res.status(404).json({ success: false, message: 'Admin account not found' });
    if (String(user._id) === String(req.user._id) && req.body.isActive === false) {
      return res.status(400).json({ success: false, message: 'You cannot deactivate your own account' });
    }

    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.isActive !== undefined) user.isActive = Boolean(req.body.isActive);
    if (req.body.password) {
      if (req.body.password.length < 8) return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' });
      user.password = req.body.password;
    }
    await user.save();
    res.json({ success: true, data: { _id: user._id, name: user.name, email: user.email, role: user.role, isActive: user.isActive, updatedAt: user.updatedAt } });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Could not update admin account', error: error.message });
  }
};
