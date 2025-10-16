import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import routes from "./routes/index.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: ["https://teamserver.cloud", "https://visitinglinks.com","https://visitinglink.com", "http://localhost:5173","https://card-gen-landing-page.vercel.app"], // allowed domains
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,  // if you're using cookies or tokens
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", routes);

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
    // console.log("✅ MongoDB Atlas Connected Successfully");
    // console.log("🔐 Admin credentials:", process.env.ADMIN_USERNAME, ":", process.env.ADMIN_PASSWORD);
  } catch (err) {
    // console.error("❌ MongoDB connection failed:", err.message);
    // console.error("🔍 Full error:", err);
    process.exit(1);
  }
};

connectDB();

// Server Listener
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});