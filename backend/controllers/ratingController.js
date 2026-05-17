const Rating = require('../models/Rating');
const ServiceRequest = require('../models/ServiceRequest');
const User = require('../models/User');


const submitRating = async (req, res) => {
  try {
    const { requestId, rating, comment } = req.body;

    const request = await ServiceRequest.findById(requestId);
    if (!request || request.status !== 'completed') {
      return res.status(400).json({ message: 'Can only rate completed requests' });
    }

    const isCustomer = req.user.role === 'customer';
    const isProvider = req.user.role === 'provider';

    if (isCustomer && request.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (isProvider && request.providerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const toUser = isCustomer ? request.providerId : request.customerId;
    const type = isCustomer ? 'provider' : 'customer';

    const existingRating = await Rating.findOne({ requestId, fromUser: req.user._id });
    if (existingRating) {
      return res.status(400).json({ message: 'You have already rated this request' });
    }

    const newRating = await Rating.create({
      requestId,
      fromUser: req.user._id,
      toUser,
      rating,
      comment: comment || '',
      type,
    });

    if (type === 'provider') {
      const allRatings = await Rating.find({ toUser, type: 'provider' });
      const avgRating = allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length;

      await User.findByIdAndUpdate(toUser, {
        rating: Math.round(avgRating * 10) / 10,
        totalRatings: allRatings.length,
      });
    }

    res.status(201).json(newRating);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already rated this request' });
    }
    res.status(500).json({ message: error.message });
  }
};

const getProviderRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ toUser: req.params.id, type: 'provider' })
      .populate('fromUser', 'name')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitRating, getProviderRatings };
