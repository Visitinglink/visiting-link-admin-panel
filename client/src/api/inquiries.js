import { authenticatedFetch } from './auth.js';

// Get all inquiries
export const getAllInquiries = async () => {
  try {
    const response = await authenticatedFetch('/inquiries');
    return response.data || response.inquiries || response;
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    throw error;
  }
};

// Get inquiry by ID
export const getInquiryById = async (id) => {
  try {
    const response = await authenticatedFetch(`/inquiries/${id}`);
    return response.data || response;
  } catch (error) {
    console.error('Error fetching inquiry:', error);
    throw error;
  }
};

// Update inquiry
export const updateInquiry = async (id, updateData) => {
  try {
    const response = await authenticatedFetch(`/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData)
    });
    return response.data || response;
  } catch (error) {
    console.error('Error updating inquiry:', error);
    throw error;
  }
};

// Delete inquiry
export const deleteInquiry = async (id) => {
  try {
    return await authenticatedFetch(`/inquiries/${id}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    throw error;
  }
};

// Bulk delete inquiries (admin/superadmin; requires password)
export const bulkDeleteInquiries = async (inquiryIds, password) => {
  try {
    const response = await authenticatedFetch('/inquiries/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ inquiryIds, password }),
    });
    return response;
  } catch (error) {
    console.error('Error bulk deleting inquiries:', error);
    throw error;
  }
};

// Get inquiry statistics
export const getInquiryStats = async () => {
  try {
    return await authenticatedFetch('/inquiries/stats');
  } catch (error) {
    console.error('Error fetching inquiry stats:', error);
    throw error;
  }
};

// Superadmin: create inquiry for a user (by userId)
export const createInquiryForUser = async (userId, message, businessType) => {
  try {
    const response = await authenticatedFetch('/inquiries/admin/create-for-user', {
      method: 'POST',
      body: JSON.stringify({ userId, message, businessType }),
    });
    return response.data || response;
  } catch (error) {
    console.error('Error creating inquiry for user:', error);
    throw error;
  }
};
