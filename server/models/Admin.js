import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 50
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'superadmin'],
    default: 'admin'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true,
  collection: 'admins'
});

// Compare password method (plain text comparison)
adminSchema.methods.comparePassword = function(candidatePassword) {
  return this.password === candidatePassword;
};

// Static method to find by name
adminSchema.statics.findByName = function(name) {
  return this.findOne({ name: name, isActive: true });
};

// Index for better query performance
adminSchema.index({ name: 1 });
adminSchema.index({ role: 1 });
adminSchema.index({ isActive: 1 });

export default mongoose.model('Admin', adminSchema);
