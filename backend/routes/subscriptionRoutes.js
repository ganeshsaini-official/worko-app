const express = require('express');
const router = express.Router();
const { upgradeToPremium, getSubscriptionStatus } = require('../controllers/subscriptionController');
const { auth, providerOnly } = require('../middleware/auth');

router.post('/upgrade', auth, providerOnly, upgradeToPremium);
router.get('/status', auth, providerOnly, getSubscriptionStatus);

module.exports = router;
