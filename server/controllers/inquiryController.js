import Inquiry from '../models/Inquiry.js';
import User from '../models/User.js';
import { validationResult } from 'express-validator';

// Utility function to validate ObjectId
const validateObjectId = (id) => {
  if (!id || typeof id !== 'string' || id.length !== 24) {
    return false;
  }
  return /^[0-9a-fA-F]{24}$/.test(id);
};

// Get all inquiries
export const getInquiries = async (req, res) => {
  try {
    const { status, businessType, resolved, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    // If user is a regular admin, only show inquiries assigned to them
    if (req.user && req.user.role === 'admin') {
      query.assignedTo = req.user.username;
    }
    
    if (status) {
      query.status = status;
    }
    
    if (businessType) {
      query.businessType = businessType;
    }
    
    if (resolved !== undefined) {
      query.resolved = resolved === 'true';
    }
    
    const skip = (page - 1) * limit;
    
    const inquiries = await Inquiry.find(query)
      .populate('userId', 'name email phone businessType')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Inquiry.countDocuments(query);
    
    res.json({
      success: true,
      data: inquiries,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalInquiries: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (err) {
    console.error('Error fetching inquiries:', err);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch inquiries',
      message: err.message 
    });
  }
};

// Get inquiry by ID
export const getInquiryById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid inquiry ID format'
      });
    }
    
    const inquiry = await Inquiry.findById(id)
      .populate('userId', 'name email phone businessType');
      
    if (!inquiry) {
      return res.status(404).json({ 
        success: false,
        error: 'Inquiry not found' 
      });
    }
    
    res.json({
      success: true,
      data: inquiry
    });
  } catch (err) {
    console.error('Error fetching inquiry:', err);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch inquiry',
      message: err.message 
    });
  }
};

// Create new inquiry (requires authentication)
export const createInquiry = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const { phone, message, businessType } = req.body;
    const userId = req.user.id;
    
    // Get user details
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }
    
    // Update user info if provided
    if (phone && phone !== user.phone) {
      user.phone = phone;
    }
    if (businessType && businessType !== user.businessType) {
      user.businessType = businessType;
    }
    if (phone || businessType) {
      await user.save();
    }
    
    const inquiry = new Inquiry({
      userId: user._id,
      name: user.name,
      email: user.email,
      phone,
      message,
      businessType
    });
    
    await inquiry.save();
    
    // Add inquiry to user's inquiries array
    user.inquiries.push(inquiry._id);
    await user.save();
    
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      data: {
        ...inquiry.toObject(),
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      }
    });
  } catch (err) {
    console.error('Error creating inquiry:', err);
    res.status(400).json({ 
      success: false,
      error: 'Failed to create inquiry',
      message: err.message 
    });
  }
};


// Update inquiry status or details (admin only)
export const updateInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid inquiry ID format'
      });
    }
    
    const { status, adminNotes, cardId, resolved, cardGenerated, generatedCard, assignedTo } = req.body;
    
    const updateData = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (cardId) updateData.cardId = cardId;
    if (resolved !== undefined) updateData.resolved = resolved;
    if (cardGenerated !== undefined) updateData.cardGenerated = cardGenerated;
    if (generatedCard) updateData.generatedCard = generatedCard;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );
    
    if (!inquiry) {
      return res.status(404).json({ 
        success: false,
        error: 'Inquiry not found' 
      });
    }
    
    res.json({
      success: true,
      message: 'Inquiry updated successfully',
      data: inquiry
    });
  } catch (err) {
    console.error('Error updating inquiry:', err);
    res.status(400).json({ 
      success: false,
      error: 'Failed to update inquiry',
      message: err.message 
    });
  }
};

// Delete inquiry
export const deleteInquiry = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid inquiry ID format'
      });
    }
    
    const inquiry = await Inquiry.findByIdAndDelete(id);
    
    if (!inquiry) {
      return res.status(404).json({ 
        success: false,
        error: 'Inquiry not found' 
      });
    }
    
    res.json({
      success: true,
      message: 'Inquiry deleted successfully'
    });
  } catch (err) {
    console.error('Error deleting inquiry:', err);
    res.status(500).json({ 
      success: false,
      error: 'Failed to delete inquiry',
      message: err.message 
    });
  }
};

// Get inquiry statistics
export const getInquiryStats = async (req, res) => {
  try {
    const stats = await Inquiry.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const businessTypeStats = await Inquiry.aggregate([
      {
        $group: {
          _id: '$businessType',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const totalInquiries = await Inquiry.countDocuments();
    const newInquiries = await Inquiry.countDocuments({ status: 'New' });
    
    res.json({
      totalInquiries,
      newInquiries,
      statusBreakdown: stats,
      businessTypeBreakdown: businessTypeStats
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
