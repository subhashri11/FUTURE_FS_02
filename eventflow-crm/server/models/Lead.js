const mongoose = require('mongoose');

// Each lead can have multiple follow-up notes. Notes are stored as an embedded
// subdocument array so they always load together with the lead they belong to.
const NoteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Note text is required'],
      trim: true,
    },
    author: {
      type: String,
      required: true,
      default: 'Admin',
    },
  },
  { timestamps: true }
);

const LeadSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    eventType: {
      type: String,
      required: true,
      enum: [
        'Wedding',
        'Birthday',
        'Corporate',
        'Reception',
        'Conference',
        'Engagement',
        'Baby Shower',
        'Concert',
        'Festival',
        'Other',
      ],
    },
    eventDate: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    venue: {
      type: String,
      trim: true,
      default: '',
    },
    guestCount: {
      type: Number,
      min: 0,
      default: 0,
    },
    budget: {
      type: Number,
      required: [true, 'Budget is required'],
      min: 0,
    },
    leadSource: {
      type: String,
      required: true,
      enum: ['Instagram', 'Facebook', 'Website', 'Referral', 'Walk-in', 'Google'],
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Converted', 'Lost'],
      default: 'New',
    },
    notes: [NoteSchema],
  },
  { timestamps: true }
);

// Useful for fast text search across the most commonly searched fields.
LeadSchema.index({ clientName: 'text', email: 'text', companyName: 'text' });

module.exports = mongoose.model('Lead', LeadSchema);
