import User from "../models/User.js";
import Admin from "../models/Admin.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Signup
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, businessType } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false,
        error: "Name, email, and password are required" 
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ 
        success: false,
        error: "User already exists with this email" 
      });
    }

    const user = await User.create({ 
      name, 
      email, 
      password,
      phone: phone || undefined,
      businessType: businessType || undefined
    });

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        businessType: user.businessType,
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        error: "Email and password are required" 
      });
    }

    const user = await User.findOne({ email });
    if (user && user.password && (await user.matchPassword(password))) {
      res.json({
        success: true,
        message: "Login successful",
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(401).json({ 
        success: false,
        error: "Invalid email or password" 
      });
    }
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate('inquiries', 'name email phone message status createdAt businessType resolved cardGenerated cardId adminNotes')
      .populate('savedCards', 'title categoryId templateId createdAt')
      .populate('appointments', 'name email phone message status createdAt');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};

// Set password for existing user (for users who registered without password)
export const setPassword = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      });
    }

    if (user.password) {
      return res.status(400).json({
        success: false,
        error: "User already has a password set"
      });
    }

    // Set the password (will be hashed by the pre-save middleware)
    user.password = password;
    await user.save();

    res.json({
      success: true,
      message: "Password set successfully",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// Admin login (supports both superadmin and regular admins)
export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ 
        success: false,
        error: "Username and password are required" 
      });
    }
    
    // First check if it's the superadmin
    const superAdminUsername = process.env.ADMIN_USERNAME || 'admin';
    const superAdminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    
    if (username === superAdminUsername && password === superAdminPassword) {
      const token = jwt.sign({ 
        id: 'superadmin', 
        role: 'superadmin',
        username: superAdminUsername 
      }, process.env.JWT_SECRET, { expiresIn: "30d" });
      
      return res.json({
        success: true,
        token,
        user: {
          id: 'superadmin',
          username: superAdminUsername,
          role: 'superadmin'
        }
      });
    }
    
    // Check regular admins
    const admin = await Admin.findByName(username);
    if (admin && await admin.comparePassword(password)) {
      // Update last login
      admin.lastLogin = new Date();
      await admin.save();
      
      const token = jwt.sign({ 
        id: admin._id, 
        role: 'admin',
        username: admin.name 
      }, process.env.JWT_SECRET, { expiresIn: "30d" });
      
      return res.json({
        success: true,
        token,
        user: {
          id: admin._id,
          username: admin.name,
          role: 'admin'
        }
      });
    }
    
    res.status(401).json({ 
      success: false,
      error: "Invalid username or password" 
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};