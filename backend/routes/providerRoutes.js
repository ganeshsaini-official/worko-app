const express = require('express');
const router = express.Router();
const { getProviders, getProviderById, toggleAvailability, updateProfile } = require('../controllers/providerController');
const { auth, providerOnly } = require('../middleware/auth');

router.get('/', getProviders);
router.get('/:id', getProviderById);
router.put('/availability', auth, providerOnly, toggleAvailability);
router.put('/profile', auth, providerOnly, updateProfile);

module.exports = router;
