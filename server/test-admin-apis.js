import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

// Test data
const testInquiry = {
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1-555-0123',
  message: 'I need a business card for my consulting firm',
  businessType: 'Business'
};

const testCard = {
  clientId: '', // Will be filled after creating inquiry
  categoryId: 'business',
  templateId: 'business-classic',
  data: {
    name: 'John Doe',
    title: 'Senior Consultant',
    company: 'Doe Consulting',
    email: 'john@example.com',
    phone: '+1-555-0123',
    website: 'https://doeconsulting.com',
    about: 'Experienced business consultant with 10+ years of expertise'
  },
  hiddenFields: ['phone'],
  customizations: {
    background: '#ffffff',
    icons: 'modern'
  }
};

async function testAPI() {
  console.log('🧪 Testing Admin Panel APIs...\n');

  try {
    // 1. Test creating an inquiry (public endpoint)
    console.log('1. Testing inquiry creation...');
    const inquiryResponse = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testInquiry)
    });
    
    if (!inquiryResponse.ok) {
      throw new Error(`Inquiry creation failed: ${inquiryResponse.status}`);
    }
    
    const createdInquiry = await inquiryResponse.json();
    console.log('✅ Inquiry created:', createdInquiry.inquiry._id);
    testCard.clientId = createdInquiry.inquiry._id;

    // 2. Test getting categories (public endpoint)
    console.log('\n2. Testing categories fetch...');
    const categoriesResponse = await fetch(`${API_BASE}/categories`);
    
    if (!categoriesResponse.ok) {
      throw new Error(`Categories fetch failed: ${categoriesResponse.status}`);
    }
    
    const categoriesData = await categoriesResponse.json();
    const categories = categoriesData.data || categoriesData;
    console.log('✅ Categories fetched:', categories.length, 'categories');
    console.log('   Categories:', categories.map(c => c.categoryName).join(', '));

    // 3. Test getting templates for business category
    console.log('\n3. Testing templates fetch...');
    const templatesResponse = await fetch(`${API_BASE}/categories/business/templates`);
    
    if (!templatesResponse.ok) {
      throw new Error(`Templates fetch failed: ${templatesResponse.status}`);
    }
    
    const templatesData = await templatesResponse.json();
    const templates = templatesData.data?.templates || templatesData;
    console.log('✅ Templates fetched:', templates.length, 'templates for business category');

    // 4. Test admin login
    console.log('\n4. Testing admin authentication...');
    const adminLoginResponse = await fetch(`${API_BASE}/auth/admin-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'admin',
        password: 'admin123'
      })
    });
    
    if (!adminLoginResponse.ok) {
      throw new Error(`Admin login failed: ${adminLoginResponse.status}`);
    }
    
    const adminAuth = await adminLoginResponse.json();
    console.log('✅ Admin login successful');
    const authToken = adminAuth.token;

    // 5. Test getting inquiries (protected endpoint)
    console.log('\n5. Testing inquiries fetch (protected)...');
    const inquiriesResponse = await fetch(`${API_BASE}/inquiries`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    
    if (!inquiriesResponse.ok) {
      throw new Error(`Inquiries fetch failed: ${inquiriesResponse.status}`);
    }
    
    const inquiries = await inquiriesResponse.json();
    console.log('✅ Inquiries fetched:', inquiries.inquiries?.length || inquiries.length, 'inquiries');

    // 6. Test card creation (protected endpoint)
    console.log('\n6. Testing card creation (protected)...');
    const cardResponse = await fetch(`${API_BASE}/cards`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(testCard)
    });
    
    if (!cardResponse.ok) {
      const error = await cardResponse.json();
      throw new Error(`Card creation failed: ${cardResponse.status} - ${error.error}`);
    }
    
    const createdCard = await cardResponse.json();
    console.log('✅ Card created:', createdCard._id);

    console.log('\n🎉 All API tests completed successfully!');
    console.log('\n📋 Summary:');
    console.log('✅ Inquiry creation (public) - Working');
    console.log('✅ Categories fetch (public) - Working');
    console.log('✅ Templates fetch (public) - Working');
    console.log('✅ Admin authentication - Working');
    console.log('✅ Inquiries fetch (protected) - Working');
    console.log('✅ Card creation (protected) - Working');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testAPI();
