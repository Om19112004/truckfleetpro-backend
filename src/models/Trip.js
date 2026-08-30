const mongoose = require('mongoose');

const dieselSchema = new mongoose.Schema(
  {
    litres: {
      type: Number,
      min: 0,
      default: 0,
    },

    rate: {
      type: Number,
      min: 0,
      default: 0,
    },

    amount: {
      type: Number,
      min: 0,
      default: 0,
    },

    odometer: {
      type: Number,
      min: 0,
    },

    fuelStation: {
      type: String,
      trim: true,
      default: '',
    },

    date: {
      type: Date,
    },

    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
);

const paymentSchema = new mongoose.Schema(
  {
    partyName: {
      type: String,
      trim: true,
      default: '',
    },

    freightAmount: {
      type: Number,
      min: 0,
      default: 0,
    },

    paymentMode: {
      type: String,
      enum: ['cash', 'cheque', 'online', 'other'],
      default: 'cheque',
    },

    paymentStatus: {
      type: String,
      enum: [
        'pending',
        'cheque_received',
        'deposited',
        'credited',
      ],
      default: 'pending',
    },

    chequeNumber: {
      type: String,
      trim: true,
      default: '',
    },

    chequeAmount: {
      type: Number,
      min: 0,
      default: 0,
    },

    chequeReceivedDate: {
      type: Date,
    },

    bankDepositDate: {
      type: Date,
    },

    accountCreditDate: {
      type: Date,
    },

    notes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
);

const checklistSchema = new mongoose.Schema(
  {
    loadingCompleted: {
      type: Boolean,
      default: false,
    },

    departed: {
      type: Boolean,
      default: false,
    },

    reachedDestination: {
      type: Boolean,
      default: false,
    },

    unloadingCompleted: {
      type: Boolean,
      default: false,
    },

    dieselAdded: {
      type: Boolean,
      default: false,
    },

    paymentReceived: {
      type: Boolean,
      default: false,
    },

    tripCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false }
);

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  tripNumber: {
  type: Number,
  min: 1,
  index: true,
},

    truck: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Truck',
      required: false,
    },

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      required: false,
    },

    from: {
      type: String,
      required: true,
      trim: true,
    },

    to: {
      type: String,
      required: true,
      trim: true,
    },

    startLocation: {
      type: String,
      trim: true,
      default: '',
    },

    endLocation: {
      type: String,
      trim: true,
      default: '',
    },

    date: {
      type: Date,
      required: true,
    },

    tripDate: {
      type: Date,
    },

    distance: {
      type: Number,
      min: 0,
      default: 0,
    },

    status: {
      type: String,
      enum: [
        'scheduled',
        'running',
        'completed',
        'cancelled',
      ],
      default: 'scheduled',
    },

    notes: {
      type: String,
      trim: true,
      default: '',
    },

    // Trip-wise diesel.
    // Optional when trip is first created.
    diesel: {
      type: dieselSchema,
      default: undefined,
    },

    // Trip-wise payment.
    // Optional when trip is first created.
    payment: {
      type: paymentSchema,
      default: undefined,
    },

    // Trip progress checklist.
    checklist: {
      type: checklistSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Trip', tripSchema);