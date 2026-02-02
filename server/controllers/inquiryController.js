import Inquiry from "../models/Inquiry.js";
import User from "../models/User.js";
import Admin from "../models/Admin.js";
import Card from "../models/Card.js";
import { validationResult } from "express-validator";
import mongoose from "mongoose";

// Utility function to validate ObjectId
const validateObjectId = (id) => {
  if (!id || typeof id !== "string" || id.length !== 24) {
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
    if (req.user && req.user.role === "admin") {
      query.assignedTo = req.user.username;
    }

    if (status) {
      query.status = status;
    }

    if (businessType) {
      query.businessType = businessType;
    }

    if (resolved !== undefined) {
      query.resolved = resolved === "true";
    }

    const skip = (page - 1) * limit;

    const inquiries = await Inquiry.find(query)
      .populate("userId", "name email phone businessType")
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
        hasPrev: page > 1,
      },
    });
  } catch (err) {
    console.error("Error fetching inquiries:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch inquiries",
      message: err.message,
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
        error: "Invalid inquiry ID format",
      });
    }

    const inquiry = await Inquiry.findById(id).populate(
      "userId",
      "name email phone businessType"
    );

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: "Inquiry not found",
      });
    }

    res.json({
      success: true,
      data: inquiry,
    });
  } catch (err) {
    console.error("Error fetching inquiry:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch inquiry",
      message: err.message,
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
        message: "Validation errors",
        errors: errors.array(),
      });
    }

    const { name, email, phone } = req.body;
    const userId = req.user.id;

    // Get user details
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    const normalizedName =
      typeof name === "string" ? name.trim() : user.name || "";
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : user.email || "";
    // Use the phone from the inquiry form (request body) for the inquiry contact. Link number/password are for login only.
    const inquiryPhoneFromForm = typeof phone === "string" ? phone.trim() : "";
    const inquiryPhone =
      inquiryPhoneFromForm ||
      (user.phone ? String(user.phone).trim() : "") ||
      "Not provided";

    const inquiry = new Inquiry({
      userId: user._id,
      name: normalizedName || user.name,
      email: normalizedEmail || user.email,
      phone: inquiryPhone,
    });

    await inquiry.save();

    // Add inquiry to user's inquiries array
    user.inquiries.push(inquiry._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      data: {
        ...inquiry.toObject(),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  } catch (err) {
    console.error("Error creating inquiry:", err);
    res.status(400).json({
      success: false,
      error: "Failed to create inquiry",
      message: err.message,
    });
  }
};

// Create inquiry for a user (superadmin only) – e.g. after creating user from admin panel
export const createInquiryForUser = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        error: "Valid userId is required",
      });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }
    const emailForInquiry =
      user.email ||
      `${(user.phone || "noreply").replace(/\D/g, "")}@phone.visitinglink.com`;
    const inquiry = new Inquiry({
      userId: user._id,
      name: user.name,
      email: emailForInquiry,
      phone: user.phone || "",
    });
    await inquiry.save();
    user.inquiries.push(inquiry._id);
    await user.save();
    res.status(201).json({
      success: true,
      message: "Inquiry created for user",
      data: inquiry,
    });
  } catch (err) {
    console.error("Error creating inquiry for user:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Failed to create inquiry for user",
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
        error: "Invalid inquiry ID format",
      });
    }

    const {
      status,
      adminNotes,
      cardId,
      resolved,
      cardGenerated,
      generatedCard,
      assignedTo,
    } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (cardId) updateData.cardId = cardId;
    if (resolved !== undefined) updateData.resolved = resolved;
    if (cardGenerated !== undefined) updateData.cardGenerated = cardGenerated;
    if (generatedCard) updateData.generatedCard = generatedCard;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;

    const inquiry = await Inquiry.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: "Inquiry not found",
      });
    }

    res.json({
      success: true,
      message: "Inquiry updated successfully",
      data: inquiry,
    });
  } catch (err) {
    console.error("Error updating inquiry:", err);
    res.status(400).json({
      success: false,
      error: "Failed to update inquiry",
      message: err.message,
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
        error: "Invalid inquiry ID format",
      });
    }

    const inquiry = await Inquiry.findById(id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: "Inquiry not found",
      });
    }
    if (inquiry.cardId) {
      await Card.findByIdAndDelete(inquiry.cardId);
    }
    await Inquiry.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (err) {
    console.error("Error deleting inquiry:", err);
    res.status(500).json({
      success: false,
      error: "Failed to delete inquiry",
      message: err.message,
    });
  }
};

// Bulk delete inquiries (admin/superadmin only; requires password confirmation)
export const bulkDeleteInquiries = async (req, res) => {
  try {
    const { inquiryIds, password } = req.body;
    if (!password) {
      return res.status(400).json({
        success: false,
        error: "Password is required to delete inquiries",
      });
    }
    if (!Array.isArray(inquiryIds) || inquiryIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: "At least one inquiry must be selected",
      });
    }
    const validIds = inquiryIds.filter(
      (id) => typeof id === "string" && validateObjectId(id)
    );
    if (validIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No valid inquiry IDs provided",
      });
    }

    const user = req.user;
    let passwordValid = false;
    if (user.role === "superadmin") {
      const superAdminPassword = process.env.ADMIN_PASSWORD || "admin123";
      passwordValid = password === superAdminPassword;
    } else if (user.role === "admin" && user.id) {
      const admin = await Admin.findById(user.id);
      passwordValid = admin && (await admin.comparePassword(password));
    }
    if (!passwordValid) {
      return res.status(401).json({
        success: false,
        error: "Invalid password",
      });
    }

    const inquiriesToDelete = await Inquiry.find(
      { _id: { $in: validIds } },
      "cardId"
    ).lean();
    const cardIdsToDelete = inquiriesToDelete
      .map((i) => i.cardId)
      .filter(Boolean);
    if (cardIdsToDelete.length > 0) {
      await Card.deleteMany({ _id: { $in: cardIdsToDelete } });
    }
    const result = await Inquiry.deleteMany({ _id: { $in: validIds } });
    res.json({
      success: true,
      message: `${result.deletedCount} inquiry(ies) deleted successfully`,
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    console.error("Error bulk deleting inquiries:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Failed to delete inquiries",
    });
  }
};

// Get inquiry statistics
export const getInquiryStats = async (req, res) => {
  try {
    const stats = await Inquiry.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const businessTypeStats = await Inquiry.aggregate([
      {
        $group: {
          _id: "$businessType",
          count: { $sum: 1 },
        },
      },
    ]);

    const totalInquiries = await Inquiry.countDocuments();
    const newInquiries = await Inquiry.countDocuments({ status: "New" });

    res.json({
      totalInquiries,
      newInquiries,
      statusBreakdown: stats,
      businessTypeBreakdown: businessTypeStats,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update payment status for an inquiry (admin only)
export const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentStatus, amount, paymentId, paymentDate, notes } = req.body;

    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid inquiry ID format",
      });
    }

    const inquiry = await Inquiry.findById(id);
    if (!inquiry) {
      return res.status(404).json({
        success: false,
        error: "Inquiry not found",
      });
    }

    // Initialize payment object if it doesn't exist
    if (!inquiry.payment) {
      inquiry.payment = {
        status: "Pending",
        currency: "INR",
        gateway: "manual",
      };
    }

    // Update payment status
    if (paymentStatus) {
      const validStatuses = [
        "Pending",
        "Processing",
        "Completed",
        "Failed",
        "Refunded",
      ];
      if (validStatuses.includes(paymentStatus)) {
        inquiry.payment.status = paymentStatus;
      } else {
        return res.status(400).json({
          success: false,
          error: `Invalid payment status. Must be one of: ${validStatuses.join(
            ", "
          )}`,
        });
      }
    }

    // Update other payment fields
    if (amount !== undefined) {
      inquiry.payment.amount = amount;
    }

    if (paymentId) {
      inquiry.payment.paymentId = paymentId;
    }

    if (paymentDate) {
      inquiry.payment.paymentDate = new Date(paymentDate);
    } else if (paymentStatus === "Completed" && !inquiry.payment.paymentDate) {
      inquiry.payment.paymentDate = new Date();
    }

    // Store admin notes in gatewayResponse if provided
    if (notes) {
      inquiry.payment.gatewayResponse = {
        ...inquiry.payment.gatewayResponse,
        adminNotes: notes,
        updatedAt: new Date(),
        updatedBy: req.user?.id || req.user?.username || "admin",
      };
    }

    await inquiry.save();

    // Update card payment status if card exists
    if (inquiry.cardId && paymentStatus === "Completed") {
      const Card = (await import("../models/Card.js")).default;
      await Card.findByIdAndUpdate(inquiry.cardId, {
        paymentStatus: "Done",
      });
    }

    res.json({
      success: true,
      message: "Payment status updated successfully",
      data: inquiry,
    });
  } catch (err) {
    console.error("Error updating payment status:", err);
    res.status(500).json({
      success: false,
      error: "Failed to update payment status",
      message: err.message,
    });
  }
};
