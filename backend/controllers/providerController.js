const User = require('../models/User');

const getProviders = async (req, res) => {
  try {
    const { service, area, city, name, available } = req.query;

    let query = { role: 'provider' };

    if (service) query.serviceCategory = service;
    if (area) query.area = { $regex: area, $options: 'i' };
    if (city) query.city = { $regex: city, $options: 'i' };
    if (name) query.name = { $regex: name, $options: 'i' };
    if (available === 'true') query.availability = true;

    const providers = await User.find(query)
      .select('-password')
      .sort({ isPremium: -1, rating: -1 }); // Premium first, then by rating

    res.json(providers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getProviderById = async (req, res) => {
  try {
    const provider = await User.findById(req.params.id).select('-password');

    if (!provider || provider.role !== 'provider') {
      return res.status(404).json({ message: 'Provider not found' });
    }

    const providerData = provider.toObject();
    delete providerData.mobile; 

    res.json(providerData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleAvailability = async (req, res) => {
  try {
    const provider = await User.findById(req.user._id);
    provider.availability = !provider.availability;
    await provider.save();

    res.json({ availability: provider.availability, message: `You are now ${provider.availability ? 'Available' : 'Busy'}` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, area, city, bio, experience } = req.body;

    const provider = await User.findById(req.user._id);
    if (name) provider.name = name;
    if (area) provider.area = area;
    if (city) provider.city = city;
    if (bio !== undefined) provider.bio = bio;
    if (experience !== undefined) provider.experience = experience;

    await provider.save();
    const updated = await User.findById(req.user._id).select('-password');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProviders, getProviderById, toggleAvailability, updateProfile };
