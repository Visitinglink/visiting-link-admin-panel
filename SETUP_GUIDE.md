# Admin Panel Setup Guide

## 🚀 **Quick Start**

### **1. Environment Setup**
Create a `.env` file in the `server` directory:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/card-gen
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/cardgen

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here

# Admin Credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Frontend URL (for CORS and QR codes)
FRONTEND_URL=http://localhost:5173
```

### **2. Install Dependencies**
```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

### **3. Setup Database**
```bash
cd server
node scripts/seedCategories.js
```

### **4. Start Development Servers**
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend (Admin Panel)
cd client
npm run dev
```

### **5. Access Admin Panel**
- **URL**: `http://localhost:5173`
- **Login**: admin / admin123

---

## 🔧 **API Testing**

### **Test All Endpoints**
```bash
cd server
node test-admin-apis.js
```

### **Manual API Testing**

#### **1. Submit Inquiry (Public)**
```bash
curl -X POST http://localhost:5000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1-555-0123",
    "message": "I need a business card",
    "businessType": "Business"
  }'
```

#### **2. Admin Login**
```bash
curl -X POST http://localhost:5000/api/auth/admin-login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

#### **3. Get Inquiries (Protected)**
```bash
curl -X GET http://localhost:5000/api/inquiries \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 📊 **Database Collections**

The system uses 3 main collections:

1. **`inquiries`** - Website form submissions
2. **`categories`** - Card categories and templates
3. **`cards`** - Generated business cards

---

## 🎯 **Admin Panel Features**

- **Directory/Leads**: View and manage all inquiries
- **Card Generator**: Create cards with field toggles
- **Dashboard**: Statistics and overview
- **Export**: Download inquiry data as Excel/CSV

---

## 🔒 **Security**

- JWT authentication for admin panel
- Protected API endpoints
- Public inquiry submission endpoint
- Input validation and sanitization

---

## 🆘 **Troubleshooting**

### **Admin Login Issues**
- Check JWT_SECRET is set in .env
- Verify admin credentials (admin/admin123)
- Ensure server is running on port 5000

### **Database Connection Issues**
- Verify MONGO_URI is correct
- Check MongoDB is running
- Run seed script to populate data

### **API Errors**
- Check server logs for detailed error messages
- Verify all required fields are provided
- Ensure proper authentication for protected endpoints

---

## 📞 **Support**

The admin panel is fully functional and ready for production use. All APIs are documented and tested.
