import mongoose from "mongoose";

// Sub-schemas for structured card data aligned with frontend CardData
const PortfolioItemSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    image: String,
  },
  { _id: false }
);

const AppointmentSchema = new mongoose.Schema(
  {
    day: String,
    time: String,
    available: { type: Boolean, default: true },
  },
  { _id: false }
);

const AppDownloadSchema = new mongoose.Schema(
  {
    appName: String,
    description: String,
    playStoreUrl: String,
    appStoreUrl: String,
  },
  { _id: false }
);

const SocialSchema = new mongoose.Schema(
  {
    facebook: String,
    instagram: String,
    linkedin: String,
    twitter: String,
  },
  { _id: false }
);

const ContactFormSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    fields: [String],
  },
  { _id: false }
);

const DesignSchema = new mongoose.Schema(
  {
    colors: {
      text: { type: String, default: "#111827" },
      background: { type: String, default: "#ffffff" },
      accent: { type: String, default: "#3b82f6" },
    },
    fontFamily: { type: String, default: "Inter, ui-sans-serif, system-ui" },
    // Optional: raw CSS for very custom tweaks (use with caution)
    customCss: { type: String },
  },
  { _id: false }
);

const LayoutSchema = new mongoose.Schema(
  {
    sectionOrder: { type: [String], default: [] },
    locked: { type: Boolean, default: false },
  },
  { _id: false }
);

const cardSchema = new mongoose.Schema(
  {
    // Core identity
    name: { type: String, required: true },
    title: { type: String },
    company: { type: String },
    tagline: { type: String },
    profilePic: { type: String },

    // Contact flattened to match frontend
    email: String,
    phone: String,
    website: String,

    // Location
    location: String,
    address: String,

    // Content sections
    about: String,
    services: [String],
    portfolio: [PortfolioItemSchema],
    appointments: [AppointmentSchema],
    appDownload: AppDownloadSchema,
    social: SocialSchema,
    contactForm: ContactFormSchema,

    // Presentation
    design: DesignSchema,
    layout: LayoutSchema,

    // Workflow status
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft",
    },

    // User reference (optional for admin-only panel)
    userId: { 
      type: String,
      default: 'admin'
    },

    // Link to original submission (if created from website submission)
    submissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Submission',
      required: false
    },

    // Public sharing
    isPublic: { type: Boolean, default: false },
    shareableLink: String,
    qrCode: String,

    // Analytics
    views: { type: Number, default: 0 },
    lastViewed: Date,

    // Backward-compat fields (for older payloads); optional
    contact: {
      phone: String,
      email: String,
      website: String,
    },
    socialLinks: {
      facebook: String,
      instagram: String,
      linkedin: String,
      twitter: String,
    },
    appointment: String,
  },
  { 
    timestamps: true,
    collection: 'cards' // Explicitly set collection name
  }
);

// Index for better query performance
cardSchema.index({ userId: 1, status: 1 });
cardSchema.index({ shareableLink: 1 });
cardSchema.index({ isPublic: 1 });

// Virtual for shareable link generation
cardSchema.virtual('publicUrl').get(function() {
  return `${process.env.FRONTEND_URL}/card/${this._id}`;
});

// Pre-save middleware to generate shareable link
cardSchema.pre('save', function(next) {
  if (this.isNew || this.isModified('isPublic')) {
    this.shareableLink = this.publicUrl;
  }
  next();
});

export default mongoose.model("Card", cardSchema);
