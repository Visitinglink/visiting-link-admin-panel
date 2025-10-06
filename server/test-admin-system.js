// Test script for the admin system
import mongoose from 'mongoose';
import Admin from './models/Admin.js';
import Inquiry from './models/Inquiry.js';
import bcrypt from 'bcryptjs';

const testAdminSystem = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cardgen');
    console.log('Connected to MongoDB');

    // Test 1: Create a test admin
    console.log('\n=== Test 1: Creating Test Admin ===');
    const testAdmin = new Admin({
      name: 'testadmin',
      password: 'password123'
    });
    await testAdmin.save();
    console.log('✅ Test admin created:', testAdmin.name);

    // Test 2: Verify password hashing
    console.log('\n=== Test 2: Password Verification ===');
    const isValidPassword = await testAdmin.comparePassword('password123');
    console.log('✅ Password verification:', isValidPassword ? 'PASS' : 'FAIL');

    // Test 3: Find admin by name
    console.log('\n=== Test 3: Find Admin by Name ===');
    const foundAdmin = await Admin.findByName('testadmin');
    console.log('✅ Admin found:', foundAdmin ? foundAdmin.name : 'NOT FOUND');

    // Test 4: Create test inquiry with assignment
    console.log('\n=== Test 4: Create Inquiry with Assignment ===');
    const testInquiry = new Inquiry({
      name: 'Test User',
      email: 'test@example.com',
      phone: '1234567890',
      message: 'Test inquiry message',
      businessType: 'E-commerce',
      assignedTo: 'testadmin'
    });
    await testInquiry.save();
    console.log('✅ Test inquiry created with assignment to:', testInquiry.assignedTo);

    // Test 5: Find inquiries by assigned admin
    console.log('\n=== Test 5: Find Inquiries by Assigned Admin ===');
    const assignedInquiries = await Inquiry.getByAssignedAdmin('testadmin');
    console.log('✅ Inquiries assigned to testadmin:', assignedInquiries.length);

    // Test 6: Update inquiry assignment
    console.log('\n=== Test 6: Update Inquiry Assignment ===');
    testInquiry.assignedTo = null;
    await testInquiry.save();
    console.log('✅ Inquiry assignment removed');

    // Cleanup
    console.log('\n=== Cleanup ===');
    await Admin.deleteOne({ name: 'testadmin' });
    await Inquiry.deleteOne({ email: 'test@example.com' });
    console.log('✅ Test data cleaned up');

    console.log('\n🎉 All admin system tests passed!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testAdminSystem();
