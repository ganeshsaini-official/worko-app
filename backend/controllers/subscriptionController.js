const User = require('../models/User');

const upgradeToPremium = async (req, res) => {
  try {
    const provider = await User.findById(req.user._id);

    if (provider.isPremium) {
      provider.premiumExpiry = new Date(provider.premiumExpiry.getTime() + 30 * 24 * 60 * 60 * 1000);
    } else {
      provider.isPremium = true;
      provider.premiumExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    }

    await provider.save();

    res.json({
      message: 'Premium activated successfully! You will appear at the top of search results.',
      isPremium: provider.isPremium,
      premiumExpiry: provider.premiumExpiry,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSubscriptionStatus = async (req, res) => {
  try {
    const provider = await User.findById(req.user._id).select('isPremium premiumExpiry');

    if (provider.isPremium && provider.premiumExpiry && new Date() > provider.premiumExpiry) {
      provider.isPremium = false;
      provider.premiumExpiry = null;
      await provider.save();
    }

    res.json({
      isPremium: provider.isPremium,
      premiumExpiry: provider.premiumExpiry,
      daysRemaining: provider.isPremium
        ? Math.ceil((new Date(provider.premiumExpiry) - new Date()) / (1000 * 60 * 60 * 24))
        : 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { upgradeToPremium, getSubscriptionStatus };
