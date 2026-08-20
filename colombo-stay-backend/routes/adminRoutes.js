const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { getDashboard, listUsers, createUser, updateUser } = require('../controllers/adminController');

const router = express.Router();
router.use(requireAdmin);
router.get('/dashboard', getDashboard);
router.route('/users').get(listUsers).post(createUser);
router.patch('/users/:id', updateUser);

module.exports = router;
