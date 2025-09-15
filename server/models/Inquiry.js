import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  businessType: {
    type: String,
    required: true,
    enum: ['business', 'doctor', 'lawyer', 'artist', 'freelancer'],
    trim: true
  },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Completed', 'Archived'],
    default: 'New'
  },
  // Whether the inquiry has been resolved by admin
  resolved: {
    type: Boolean,
    default: false
  },
  // Whether a card has been generated for this inquiry
  cardGenerated: {
    type: Boolean,
    default: false
  },
  // Reference to generated card (if any)
  cardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Card',
    default: null
  },
  // Admin notes
  adminNotes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true,
  collection: 'inquiries'
});

// Indexes for better query performance
inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ businessType: 1 });
inquirySchema.index({ email: 1 });

// Static methods
inquirySchema.statics.getByStatus = function(status) {
  return this.find({ status: status }).sort({ createdAt: -1 });
};

inquirySchema.statics.getByBusinessType = function(businessType) {
  return this.find({ businessType: businessType }).sort({ createdAt: -1 });
};

inquirySchema.statics.getPendingInquiries = function() {
  return this.find({ status: { $in: ['New', 'In Progress'] } }).sort({ createdAt: -1 });
};

export default mongoose.model('Inquiry', inquirySchema);
