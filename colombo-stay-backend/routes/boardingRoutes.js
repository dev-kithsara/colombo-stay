const express = require('express');
const router = express.Router();
const {
  getAllBoardings,
  getBoardingById,
  createBoarding,
  updateBoarding,
  deleteBoarding
} = require('../controllers/boardingController');
const { requireAdmin } = require('../middleware/auth');

// Routes for all boardings
router.route('/').get(getAllBoardings).post(requireAdmin, createBoarding);
router.get('/admin/all', requireAdmin, getAllBoardings);

// Routes for specific boarding by ID
router.route('/:id').get(getBoardingById).put(requireAdmin, updateBoarding).delete(requireAdmin, deleteBoarding);

module.exports = router;
