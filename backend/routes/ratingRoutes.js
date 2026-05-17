const express = require('express');
const router = express.Router();
const { submitRating, getProviderRatings } = require('../controllers/ratingController');
const { auth } = require('../middleware/auth');

router.post('/', auth, submitRating);
router.get('/provider/:id', getProviderRatings);

module.exports = router;
