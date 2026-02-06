import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: ["https://teamserver.cloud", "https://www.visitinglink.com", "http://localhost:5173", "http://localhost:3000", "https://card-gen-landing-page.vercel.app", "http://localhost:5174"], // allowed domains
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,  // if you're using cookies or tokens
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Add headers for Google OAuth popup compatibility
app.use((req, res, next) => {
  // Set Cross-Origin-Opener-Policy to allow Google OAuth popup
  // Using 'unsafe-none' allows popups from different origins (Google OAuth)
  res.setHeader('Cross-Origin-Opener-Policy', 'unsafe-none');
  res.setHeader('Cross-Origin-Embedder-Policy', 'unsafe-none');
  // Also set Access-Control-Allow-Origin explicitly for CORS
  const origin = req.headers.origin;
  if (origin && ['http://localhost:5173', 'http://localhost:5174', 'https://www.visitinglink.com', 'https://teamserver.cloud'].includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

// Error handling middleware (must be after routes)
app.use((err, req, res, next) => {
  console.error("Error:", err);
  // Multer file size limit (e.g. PDF or image too large)
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      success: false,
      error: "File size must be 10 MB or less.",
    });
  }
  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal server error"
  });
});

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Set default environment variables if not provided
process.env.ADMIN_USERNAME = process.env.ADMIN_USERNAME;
process.env.ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
process.env.JWT_SECRET = process.env.JWT_SECRET;

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    // Drop old non-sparse email index so sparse unique index allows multiple null emails (phone-only users)
    const User = (await import("./models/User.js")).default;
    await User.collection.dropIndex("email_1").catch(() => {});
    await User.syncIndexes();
  } catch (err) {
    // console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

connectDB();

// Server Listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});