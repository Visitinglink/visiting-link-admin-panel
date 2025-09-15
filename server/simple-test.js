import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testAdminLogin() {
  try {
    console.log('Testing admin login...');
    
    const response = await fetch(`${API_BASE}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123'
      })
    });
    
    if (!response.ok) {
      throw new Error(`Admin login failed: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Admin login successful!');
    console.log('Token received:', result.token ? 'Yes' : 'No');
    
    // Test protected route
    console.log('\nTesting protected route...');
    const protectedResponse = await fetch(`${API_BASE}/inquiries`, {
      headers: {
        'Authorization': `Bearer ${result.token}`
      }
    });
    
    if (protectedResponse.ok) {
      console.log('✅ Protected route accessible!');
    } else {
      console.log('❌ Protected route failed:', protectedResponse.status);
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAdminLogin();
