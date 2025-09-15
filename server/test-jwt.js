import jwt from 'jsonwebtoken';

// Test JWT with your secret
const JWT_SECRET = 'your_jwt_secret_key';

console.log('Testing JWT with your secret...');

try {
  // Create a token
  const token = jwt.sign({
    id: 'admin',
    role: 'admin',
    username: 'admin'
  }, JWT_SECRET, { expiresIn: "30d" });
  
  console.log('✅ Token created successfully');
  console.log('Token (first 50 chars):', token.substring(0, 50) + '...');
  
  // Verify the token
  const decoded = jwt.verify(token, JWT_SECRET);
  console.log('✅ Token verified successfully');
  console.log('Decoded payload:', decoded);
  
} catch (error) {
  console.error('❌ JWT error:', error.message);
}
