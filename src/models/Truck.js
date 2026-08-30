const mongoose = require('mongoose');

const truckSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    make: {
      type: String,
      required: true,
      trim: true,
    },

    model: {
      type: String,
      required: true,
      trim: true,
    },

    year: {
      type: Number,
      required: true,
    },

    truckType: {
      type: String,
      required: true,
      trim: true,
    },

    capacity: {
      type: Number,
      required: true,
    },

    address: {
      type: String,
      trim: true,
      default: '',
    },

    // ================================
    // DOCUMENT EXPIRY DATES
    // ================================

    fitnessExpiry: {
      type: Date,
      default: null,
    },

    taxExpiry: {
      type: Date,
      default: null,
    },

    insuranceExpiry: {
      type: Date,
      default: null,
    },

    puccExpiry: {
      type: Date,
      default: null,
    },

    permitExpiry: {
      type: Date,
      default: null,
    },

    nationalPermitExpiry: {
      type: Date,
      default: null,
    },

    // ================================

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      default: null,
    },

    status: {
      type: String,
      enum: ['available', 'on_trip', 'maintenance', 'inactive'],
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Truck', truckSchema);