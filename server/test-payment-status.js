import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testPaymentStatus() {
  try {
    console.log('🧪 Testing Payment Status API...\n');

    // 1. Admin login
    console.log('1. Testing admin login...');
    const loginResponse = await fetch(`${API_BASE}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123'
      })
    });
    
    if (!loginResponse.ok) {
      throw new Error(`Admin login failed: ${loginResponse.status}`);
    }
    
    const authData = await loginResponse.json();
    console.log('✅ Admin login successful');
    const token = authData.token;

    // 2. Create a test inquiry
    console.log('\n2. Creating test inquiry...');
    const inquiryResponse = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Payment User',
        email: 'test@payment.com',
        phone: '+1-555-0123',
        businessType: 'Business',
        message: 'Testing payment status functionality'
      })
    });
    
    if (!inquiryResponse.ok) {
      throw new Error(`Inquiry creation failed: ${inquiryResponse.status}`);
    }
    
    const inquiry = await inquiryResponse.json();
    console.log('✅ Test inquiry created:', inquiry._id);

    // 3. Create a test card
    console.log('\n3. Creating test card...');
    const cardResponse = await fetch(`${API_BASE}/cards`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        clientId: inquiry._id,
        categoryId: 'business',
        templateId: 'business-professional',
        data: {
          name: 'Test Payment User',
          title: 'CEO',
          company: 'Test Company',
          email: 'test@payment.com',
          phone: '+1-555-0123'
        },
        hiddenFields: []
      })
    });
    
    if (!cardResponse.ok) {
      throw new Error(`Card creation failed: ${cardResponse.status}`);
    }
    
    const card = await cardResponse.json();
    console.log('✅ Test card created:', card._id);
    console.log('   Initial payment status:', card.paymentStatus);

    // 4. Test payment status update to Done
    console.log('\n4. Testing payment status update to Done...');
    const updateResponse = await fetch(`${API_BASE}/cards/${card._id}/payment-status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        paymentStatus: 'Done'
      })
    });
    
    if (!updateResponse.ok) {
      throw new Error(`Payment status update failed: ${updateResponse.status}`);
    }
    
    const updateResult = await updateResponse.json();
    console.log('✅ Payment status updated to Done');
    console.log('   Response:', updateResult);

    // 5. Test payment status update back to Pending
    console.log('\n5. Testing payment status update to Pending...');
    const updateResponse2 = await fetch(`${API_BASE}/cards/${card._id}/payment-status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        paymentStatus: 'Pending'
      })
    });
    
    if (!updateResponse2.ok) {
      throw new Error(`Payment status update failed: ${updateResponse2.status}`);
    }
    
    const updateResult2 = await updateResponse2.json();
    console.log('✅ Payment status updated to Pending');
    console.log('   Response:', updateResult2);

    // 6. Test invalid payment status
    console.log('\n6. Testing invalid payment status...');
    const invalidResponse = await fetch(`${API_BASE}/cards/${card._id}/payment-status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        paymentStatus: 'InvalidStatus'
      })
    });
    
    if (invalidResponse.ok) {
      console.log('❌ Invalid payment status was accepted (should have failed)');
    } else {
      console.log('✅ Invalid payment status correctly rejected');
    }

    console.log('\n🎉 All payment status tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testPaymentStatus();
