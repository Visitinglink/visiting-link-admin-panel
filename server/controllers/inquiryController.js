import Inquiry from '../models/Inquiry.js';

// Get all inquiries
export const getInquiries = async (req, res) => {
  try {
    const { status, businessType, resolved, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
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
    const inquiry = await Inquiry.findById(req.params.id);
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
    res.status(400).json({ 
      success: false,
      error: 'Failed to fetch inquiry',
      message: err.message 
    });
  }
};

// Create new inquiry (from website form)
export const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, message, businessType } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !message || !businessType) {
      return res.status(400).json({ 
        error: 'All fields are required: name, email, phone, message, businessType' 
      });
    }
    
    // Validate business type
    const validBusinessTypes = ['Business', 'Events', 'E-commerce', 'Creative', 'Healthcare'];
    if (!validBusinessTypes.includes(businessType)) {
      return res.status(400).json({ 
        error: 'Invalid business type. Must be one of: ' + validBusinessTypes.join(', ') 
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    const inquiry = new Inquiry({
      name,
      email,
      phone,
      message,
      businessType
    });
    
    await inquiry.save();
    
    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully',
      inquiry
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update inquiry status or details (admin only)
export const updateInquiry = async (req, res) => {
  try {
    const { status, adminNotes, cardId, resolved, cardGenerated } = req.body;
    
    const updateData = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (cardId) updateData.cardId = cardId;
    if (resolved !== undefined) updateData.resolved = resolved;
    if (cardGenerated !== undefined) updateData.cardGenerated = cardGenerated;
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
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
    const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
    
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    
    res.json({
      success: true,
      message: 'Inquiry deleted successfully'
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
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
