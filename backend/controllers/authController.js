const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};


const register = async (req, res) => {
  try {
    const { name, mobile, password, role, serviceCategory, area, city, experience, bio } = req.body;

    const userExists = await User.findOne({ mobile });
    if (userExists) {
      return res.status(400).json({ message: 'User with this mobile already exists' });
    }

    // Create user
    const userData = { name, mobile, password, role };
    if (role === 'provider') {
      userData.serviceCategory = serviceCategory;
      userData.area = area;
      userData.city = city || 'Jaipur';
      userData.experience = experience || 0;
      userData.bio = bio || '';
    }

    const user = await User.create(userData);

    const token = generateToken(user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      serviceCategory: user.serviceCategory,
      area: user.area,
      city: user.city,
      availability: user.availability,
      isPremium: user.isPremium,
      rating: user.rating,
      totalRatings: user.totalRatings,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await User.findOne({ mobile });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid mobile or password' });
    }

    // Check premium expiry
    user.checkPremium();

    const token = generateToken(user._id);

    res.json({
      _id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      serviceCategory: user.serviceCategory,
      area: user.area,
      city: user.city,
      availability: user.availability,
      isPremium: user.isPremium,
      rating: user.rating,
      totalRatings: user.totalRatings,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, getMe };
