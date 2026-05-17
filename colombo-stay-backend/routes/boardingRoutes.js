const express = require('express');
const router = express.Router();
const {
  getAllBoardings,
  getBoardingById,
  createBoarding,
  updateBoarding,
  deleteBoarding
} = require('../controllers/boardingController');

// Routes for all boardings
router.route('/').get(getAllBoardings).post(createBoarding);

// Routes for specific boarding by ID
router.route('/:id').get(getBoardingById).put(updateBoarding).delete(deleteBoarding);

module.exports = router;