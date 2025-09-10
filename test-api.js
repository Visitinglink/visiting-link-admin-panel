// Simple test script to verify API endpoints
const testAPI = async () => {
  const baseURL = 'http://localhost:5000/api';
  
  try {
    console.log('Testing Authentication and Card API endpoints...');
    
    // Test admin login
    console.log('\n1. Testing POST /api/auth/admin-login');
    const loginResponse = await fetch(`${baseURL}/auth/admin-login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123'
      })
    });
    
    const loginData = await loginResponse.json();
    console.log('Login Response:', loginData);
    
    if (!loginData.token) {
      throw new Error('Login failed - no token received');
    }
    
    const token = loginData.token;
    
    // Test GET all cards
    console.log('\n2. Testing GET /api/cards');
    const getResponse = await fetch(`${baseURL}/cards`);
    const getData = await getResponse.json();
    console.log('GET All Cards Response:', getData);
    
    // Test POST new card (using authenticated cards endpoint)
    console.log('\n3. Testing POST /api/cards (authenticated)');
    const testCard = {
      name: 'Test User',
      title: 'Test Title',
      company: 'Test Company',
      email: 'test@example.com',
      phone: '+1234567890',
      userId: 'admin',
      design: {
        colors: {
          background: '#3B82F6',
          text: '#FFFFFF',
          accent: '#1E40AF'
        },
        fontFamily: 'Inter, sans-serif'
      },
      layout: {
        sectionOrder: ['profileHeader', 'contactDetails', 'about']
      },
      status: 'Draft',
      isPublic: false
    };
    
    const postResponse = await fetch(`${baseURL}/cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(testCard)
    });
    
    const postData = await postResponse.json();
    console.log('POST Card Response:', postData);
    
    if (postData._id) {
      // Test GET by ID (using cards endpoint)
      console.log('\n4. Testing GET /api/cards/:id');
      const getByIdResponse = await fetch(`${baseURL}/cards/${postData._id}`);
      const getByIdData = await getByIdResponse.json();
      console.log('GET Card by ID Response:', getByIdData);
      
      // Test UPDATE (using authenticated cards endpoint)
      console.log('\n5. Testing PUT /api/cards/:id (authenticated)');
      const updateData = { ...postData, name: 'Updated Test User' };
      const putResponse = await fetch(`${baseURL}/cards/${postData._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });
      
      const putData = await putResponse.json();
      console.log('PUT Card Response:', putData);
      
      // Test toggle public status
      console.log('\n6. Testing PATCH /api/cards/:id/toggle-public (authenticated)');
      const toggleResponse = await fetch(`${baseURL}/cards/${postData._id}/toggle-public`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const toggleData = await toggleResponse.json();
      console.log('Toggle Public Response:', toggleData);
      
      // Test analytics
      console.log('\n7. Testing GET /api/cards/:id/analytics (authenticated)');
      const analyticsResponse = await fetch(`${baseURL}/cards/${postData._id}/analytics`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const analyticsData = await analyticsResponse.json();
      console.log('Analytics Response:', analyticsData);
    }
    
    console.log('\n✅ All card API tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

// Run the test
testAPI();
