const jwt = require('jsonwebtoken');
const User = require('../models/User');

function createToken(user) {
  return jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' });
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || user.isActive === false || !(await user.matchesPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    res.json({
      success: true,
      token: createToken(user),
      user: { name: user.name, email: user.email, role: user.role, isActive: user.isActive !== false }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not sign in', error: error.message });
  }
};

exports.me = (req, res) => {
  res.json({ success: true, user: { name: req.user.name, email: req.user.email, role: req.user.role, isActive: req.user.isActive !== false } });
};
