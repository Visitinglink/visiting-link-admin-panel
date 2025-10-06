import Admin from '../models/Admin.js';
import Inquiry from '../models/Inquiry.js';

// Get all admins (superadmin only)
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find({ isActive: true }).select('-password');
    res.json(admins);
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
    const adminResponse = await Admin.findById(newAdmin._id).select('-password');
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
    
    const admin = await Admin.findByIdAndUpdate(id, updateData, { new: true }).select('-password');
    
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
