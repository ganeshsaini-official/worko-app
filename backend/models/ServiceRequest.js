const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  serviceCategory: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: [true, 'Please describe the problem'],
    maxlength: 500,
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
  },
  scheduledDate: {
    type: Date,
    default: null,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'ongoing', 'completed', 'cancelled'],
    default: 'pending',
  },
  cancelReason: {
    type: String,
    default: '',
  },
  completedAt: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
