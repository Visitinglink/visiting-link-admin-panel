# Admin Panel & Backend APIs - Complete Implementation

## 🎯 **Scope: Admin Panel & Backend APIs Only**

This implementation focuses exclusively on the **Admin Panel** and **Backend APIs** as requested. The website frontend and inquiry form are handled separately.

---

## 🏗️ **Architecture Overview**

### **Admin Panel (Frontend)**
- **Route**: `/` (root) - Admin panel loads directly
- **Authentication**: JWT-based admin login
- **Components**: Directory/Leads, Card Generator, Dashboard

### **Backend APIs**
- **Base URL**: `http://localhost:5000/api`
- **Authentication**: JWT tokens for protected endpoints
- **Database**: MongoDB with proper collections

---

## 📊 **Database Collections**

### **1. Inquiries Collection**
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String (required),
  message: String (required),
  businessType: String (required) // Business, Events, E-commerce, Creative, Healthcare
  status: String (default: 'New') // New, In Progress, Completed, Archived
  cardId: ObjectId (optional) // Reference to generated card
  adminNotes: String (optional)
  createdAt: Date,
  updatedAt: Date
}
```

### **2. Categories Collection**
```javascript
{
  _id: ObjectId,
  categoryId: String (unique), // business, events, ecommerce, creative, healthcare
  categoryName: String, // Business, Events, E-commerce, Creative, Healthcare
  description: String,
  icon: String,
  templates: [TemplateSchema],
  isActive: Boolean (default: true),
  order: Number
}
```

### **3. Cards Collection**
```javascript
{
  _id: ObjectId,
  clientId: ObjectId (required), // Reference to inquiry
  categoryId: String (required),
  templateId: String (required),
  data: Object (required), // All form fields
  hiddenFields: [String], // Fields toggled OFF
  customizations: Object, // Template customizations
  adminId: String (default: 'admin'),
  status: String (default: 'Draft'), // Draft, Published, Archived
  isPublic: Boolean (default: false),
  shareableLink: String,
  qrCode: String,
  views: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 **API Endpoints**

### **Public Endpoints (No Authentication Required)**

#### **Inquiry Submission**
```http
POST /api/inquiries
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com", 
  "phone": "+1-555-0123",
  "message": "I need a business card",
  "businessType": "Business"
}
```

#### **Categories & Templates**
```http
GET /api/categories
GET /api/categories/:categoryId
GET /api/categories/:categoryId/templates
GET /api/categories/:categoryId/templates/:templateId
```

#### **Public Card Viewing**
```http
GET /api/cards/:cardId
```

### **Protected Endpoints (Admin Authentication Required)**

#### **Authentication**
```http
POST /api/auth/admin-login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

#### **Inquiry Management**
```http
GET /api/inquiries
GET /api/inquiries/:id
PUT /api/inquiries/:id
DELETE /api/inquiries/:id
GET /api/inquiries/stats
```

#### **Card Management**
```http
GET /api/cards
POST /api/cards
GET /api/cards/:id
PUT /api/cards/:id
DELETE /api/cards/:id
GET /api/cards/client/:clientId
PATCH /api/cards/:id/toggle-public
GET /api/cards/:id/analytics
```

---

## 🎨 **Admin Panel Features**

### **1. Directory/Leads Section**
- ✅ View all inquiries from website submissions
- ✅ Filter by status (New, In Progress, Completed, Archived)
- ✅ Search by name, email, business type
- ✅ Export to Excel/CSV
- ✅ Generate card button for each inquiry
- ✅ Status tracking and updates

### **2. Card Generator**
- ✅ Dynamic category selection (pre-selected based on business type)
- ✅ Template selection (static and custom templates)
- ✅ Field toggles (show/hide) for each form field
- ✅ Real-time preview while filling data
- ✅ Customization options for custom templates
- ✅ Save card with inquiry reference

### **3. Dashboard**
- ✅ Inquiry statistics
- ✅ Card generation metrics
- ✅ Recent activity overview

---

## 🗃️ **5 Fixed Categories with Templates**

### **1. Business**
- **Static Template**: `business-classic` - Professional corporate layout
- **Custom Template**: `business-custom` - Fully customizable with branding options

### **2. Events** 
- **Static Template**: `events-conference` - Conference speaker layout
- **Custom Template**: `events-custom` - Flexible event branding

### **3. E-commerce**
- **Static Template**: `ecommerce-store` - Store owner layout
- **Custom Template**: `ecommerce-custom` - Product showcase options

### **4. Creative**
- **Static Template**: `creative-portfolio` - Portfolio showcase layout
- **Custom Template**: `creative-custom` - Artistic customization options

### **5. Healthcare**
- **Static Template**: `healthcare-doctor` - Medical professional layout
- **Custom Template**: `healthcare-custom` - Medical branding options

---

## 🚀 **Setup & Installation**

### **1. Database Setup**
```bash
cd server
node scripts/seedCategories.js
```

### **2. Environment Variables**
```env
MONGO_URI=mongodb://localhost:27017/card-gen
PORT=5000
JWT_SECRET=your-jwt-secret-key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### **3. Start Development Servers**
```bash
# Backend
cd server
npm start

# Frontend (Admin Panel)
cd client  
npm run dev
```

### **4. Access Admin Panel**
- **URL**: `http://localhost:5173`
- **Login**: admin / admin123

---

## 🔒 **Security Features**

- ✅ JWT-based authentication for admin panel
- ✅ Protected API endpoints (admin only)
- ✅ Public inquiry submission endpoint
- ✅ Input validation and sanitization
- ✅ CORS configuration for cross-origin requests

---

## 📈 **Key Features Implemented**

### **Admin Panel**
- ✅ Complete inquiry management system
- ✅ Dynamic card generation with field toggles
- ✅ Real-time preview functionality
- ✅ Status tracking and workflow management
- ✅ Export capabilities (Excel/CSV)
- ✅ Responsive design with modern UI

### **Backend APIs**
- ✅ RESTful API design
- ✅ Proper error handling and validation
- ✅ Database relationships and references
- ✅ Authentication middleware
- ✅ Comprehensive CRUD operations
- ✅ Statistics and analytics endpoints

### **Database**
- ✅ Proper schema design with relationships
- ✅ Indexing for performance
- ✅ Data validation and constraints
- ✅ Seed script for initial data

---

## 🧪 **Testing**

### **API Test Script**
```bash
cd server
node test-admin-apis.js
```

**Test Coverage:**
- ✅ Inquiry creation (public)
- ✅ Categories fetch (public)
- ✅ Templates fetch (public)
- ✅ Admin authentication
- ✅ Protected endpoints access
- ✅ Card creation workflow

---

## 📝 **Usage Workflow**

1. **Website submits inquiry** → `POST /api/inquiries`
2. **Admin logs in** → `POST /api/auth/admin-login`
3. **Admin views inquiries** → `GET /api/inquiries` (protected)
4. **Admin generates card** → `POST /api/cards` (protected)
5. **Card linked to inquiry** → `clientId` field references inquiry

---

## 🎯 **Ready for Production**

The admin panel and backend APIs are fully functional and ready for production use. The website team can integrate with the public inquiry endpoint (`POST /api/inquiries`) to submit inquiries, and admins can manage everything through the admin panel interface.

**Key Benefits:**
- ✅ Independent admin panel (no website dependencies)
- ✅ Secure API endpoints with proper authentication
- ✅ Dynamic template system with field toggles
- ✅ Complete workflow from inquiry to card generation
- ✅ Professional UI with modern design
- ✅ Comprehensive error handling and validation
