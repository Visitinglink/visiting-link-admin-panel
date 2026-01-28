import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    // Email is optional (phone-only users won't have it); keep unique only when present.
    email: { type: String, required: false, unique: true, sparse: true, lowercase: true, trim: true },
    password: { type: String, required: false }, // Optional for users who don't need authentication
    googleId: { type: String, required: false, unique: true, sparse: true }, // Google OAuth ID
    phone: { type: String, required: false, trim: true },
    // Reference to inquiries sent by this user
    inquiries: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Inquiry'
    }],
    // Reference to cards saved by this user
    savedCards: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Card'
    }],
    // Reference to appointments made by this user
    appointments: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment'
    }],
    // Additional fields for users
    businessType: { 
      type: String, 
      required: false,
      enum: [
        'E-commerce',
        'Interior Designer', 
        'Makeup Artist',
        'Travel Agent',
        'Other'
      ]
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Encrypt password before save (only if password exists)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Password check (only for users with passwords)
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false;
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
