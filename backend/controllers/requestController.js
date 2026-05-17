const ServiceRequest = require('../models/ServiceRequest');
const User = require('../models/User');

const createRequest = async (req, res) => {
  try {
    const { providerId, description, address, scheduledDate } = req.body;

    const provider = await User.findById(providerId);
    if (!provider || provider.role !== 'provider') {
      return res.status(404).json({ message: 'Provider not found' });
    }

    if (!provider.availability) {
      return res.status(400).json({ message: 'Provider is currently not available' });
    }

    const existingRequest = await ServiceRequest.findOne({
      customerId: req.user._id,
      providerId,
      status: { $in: ['pending', 'accepted', 'ongoing'] },
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'You already have an active request with this provider' });
    }

    const request = await ServiceRequest.create({
      customerId: req.user._id,
      providerId,
      serviceCategory: provider.serviceCategory,
      description,
      address,
      scheduledDate: scheduledDate || null,
    });

    const populated = await ServiceRequest.findById(request._id)
      .populate('customerId', 'name')
      .populate('providerId', 'name serviceCategory area');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRequests = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'customer') {
      query.customerId = req.user._id;
    } else {
      query.providerId = req.user._id;
    }

    const requests = await ServiceRequest.find(query)
      .populate('customerId', 'name mobile')
      .populate('providerId', 'name mobile serviceCategory area rating')
      .sort({ createdAt: -1 });

    const requestsWithContact = requests.map((req_item) => {
      const data = req_item.toObject();
      const isContactVisible = ['accepted', 'ongoing', 'completed'].includes(data.status);

      if (!isContactVisible) {
        if (data.customerId) delete data.customerId.mobile;
        if (data.providerId) delete data.providerId.mobile;
      }

      return data;
    });

    res.json(requestsWithContact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const { status, cancelReason } = req.body;
    const request = await ServiceRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    const isProvider = req.user.role === 'provider';
    const isCustomer = req.user.role === 'customer';

    if (isProvider && request.providerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    if (isCustomer && request.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const providerTransitions = {
      pending: ['accepted', 'cancelled'],
      accepted: ['ongoing', 'cancelled'],
      ongoing: ['completed'],
    };

    const customerTransitions = {
      pending: ['cancelled'],
    };

    const allowed = isProvider ? providerTransitions[request.status] : customerTransitions[request.status];

    if (!allowed || !allowed.includes(status)) {
      return res.status(400).json({ message: `Cannot change status from ${request.status} to ${status}` });
    }

    request.status = status;
    if (status === 'cancelled') request.cancelReason = cancelReason || '';
    if (status === 'completed') request.completedAt = new Date();

    await request.save();

    const populated = await ServiceRequest.findById(request._id)
      .populate('customerId', 'name mobile')
      .populate('providerId', 'name mobile serviceCategory area rating');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRequest, getRequests, updateRequestStatus };
