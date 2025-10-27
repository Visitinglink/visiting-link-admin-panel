import Admin from '../models/Admin.js';
import Inquiry from '../models/Inquiry.js';
import Card from '../models/Card.js';

// Get all admins (superadmin only)
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({ isActive: true });
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get admin by ID (superadmin only)
export const getAdminById = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await Admin.findById(id);
    
    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }
    
    res.json(admin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create new admin (superadmin only)
export const createAdmin = async (req, res) => {
  try {
    const { name, password } = req.body;
    
    if (!name || !password) {
      return res.status(400).json({ error: 'Name and password are required' });
    }
    
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ name });
    if (existingAdmin) {
      return res.status(400).json({ error: 'Admin with this name already exists' });
    }
    
    const newAdmin = new Admin({ name, password });
    await newAdmin.save();
    
    // Return admin without password
    const adminResponse = await Admin.findById(newAdmin._id);
    res.status(201).json({
      success: true,
      message: 'Admin created successfully',
      admin: adminResponse
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update admin (superadmin only)
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, password, isActive } = req.body;
    
    const updateData = {};
    if (name) updateData.name = name;
    if (password) updateData.password = password;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    
    const admin = await Admin.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }
    
    res.json({
      success: true,
      message: 'Admin updated successfully',
      admin
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete admin (superadmin only)
export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if admin has assigned inquiries
    const assignedInquiries = await Inquiry.find({ assignedTo: { $exists: true, $ne: null } });
    const adminToDelete = await Admin.findById(id);
    
    if (adminToDelete && assignedInquiries.some(inquiry => inquiry.assignedTo === adminToDelete.name)) {
      return res.status(400).json({ 
        error: 'Cannot delete admin with assigned inquiries. Please reassign inquiries first.' 
      });
    }
    
    const admin = await Admin.findByIdAndDelete(id);
    
    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }
    
    res.json({ message: 'Admin deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Assign inquiry to admin
export const assignInquiry = async (req, res) => {
  try {
    const { inquiryId } = req.params;
    const { assignedTo } = req.body;
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      inquiryId,
      { assignedTo },
      { new: true }
    );
    
    if (!inquiry) {
      return res.status(404).json({ error: 'Inquiry not found' });
    }
    
    res.json({
      success: true,
      message: 'Inquiry assigned successfully',
      inquiry
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get inquiries for specific admin
export const getAdminInquiries = async (req, res) => {
  try {
    const { adminName } = req.params;
    
    const inquiries = await Inquiry.getByAssignedAdmin(adminName);
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Calendar stats per admin (superadmin only)
// Query: start=ISO end=ISO (inclusive)
export const getCalendarStats = async (req, res) => {
  try {
    const { start, end, tz } = req.query;
    const startDate = start ? new Date(start) : new Date(new Date().toDateString());
    const endDate = end ? new Date(end) : new Date();
    const timezone = tz || 'UTC';

    // Inquiries assigned per day per admin
    // Use updatedAt to approximate the date an inquiry was assigned/reassigned to an admin
    const inquiriesPipeline = [
      { $match: { updatedAt: { $gte: startDate, $lte: endDate }, assignedTo: { $ne: null } } },
      { $project: { assignedTo: 1, updatedAt: 1, cardGenerated: 1, day: { $dateToString: { format: '%Y-%m-%d', date: '$updatedAt', timezone } } } },
      { $group: { _id: { day: '$day', admin: '$assignedTo' }, totalInquiries: { $sum: 1 }, pendingInquiries: { $sum: { $cond: [{ $eq: ['$cardGenerated', false] }, 1, 0] } } } }
    ];
    const inquiriesAgg = await Inquiry.aggregate(inquiriesPipeline);

    // Cards generated per day per admin (join inquiry to get assignedTo)
    const cardsPipeline = [
      { $match: { createdAt: { $gte: startDate, $lte: endDate } } },
      // Group by the adminId (creator) we store on Card at creation time
      { $project: { createdAt: 1, adminId: 1, day: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone } } } },
      { $match: { adminId: { $ne: null } } },
      { $group: { _id: { day: '$day', admin: '$adminId' }, totalCards: { $sum: 1 } } }
    ];
    const cardsAgg = await Card.aggregate(cardsPipeline);

    // Combine results
    const byDay = {};
    const upsert = (day, admin, fields) => {
      if (!byDay[day]) byDay[day] = {};
      if (!byDay[day][admin]) byDay[day][admin] = { totalInquiries: 0, totalCards: 0, pendingInquiries: 0 };
      byDay[day][admin] = { ...byDay[day][admin], ...fields };
    };

    for (const row of inquiriesAgg) {
      const day = row._id.day; const admin = row._id.admin;
      upsert(day, admin, { totalInquiries: row.totalInquiries, pendingInquiries: row.pendingInquiries });
    }
    for (const row of cardsAgg) {
      const day = row._id.day; const admin = row._id.admin;
      upsert(day, admin, { totalCards: row.totalCards });
    }

    // Convert to array sorted by day desc
    const days = Object.keys(byDay).sort((a,b) => a < b ? 1 : -1).map(d => ({ day: d, admins: Object.entries(byDay[d]).map(([admin, vals]) => ({ admin, ...vals })) }));

    // Also return admin creation dates to aid debugging/validation on UI if needed
    // Not joining admin collection here to avoid extra cost; client can fetch /api/admins

    res.json({ success: true, data: { days } });
  } catch (err) {
    console.error('getCalendarStats error:', err);
    res.status(500).json({ success: false, message: 'Failed to load calendar stats', error: err.message });
  }
};
