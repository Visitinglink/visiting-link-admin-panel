# API Documentation

Complete API documentation for the Card Generator application, including all endpoints, data models, and integration examples.

## 🌐 Base URL

All API endpoints are prefixed with:
```
http://localhost:5000/api
```

## 📊 Data Models

### User Model Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required for authenticated users),
  phone: String (optional),
  inquiries: [ObjectId], // References to inquiries sent by this user
  savedCards: [ObjectId], // References to cards saved by this user
  appointments: [ObjectId], // References to appointments made by this user
  businessType: String (enum: ['E-commerce', 'Interior Designer', 'Makeup Artist', 'Travel Agent', 'Other']),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Card Model Schema
```javascript
{
  name: String (required),
  categoryId: String (required),
  templateId: String (required),
  data: Object (required), // Card data
  customizations: Object (optional), // Customizations
  isPublic: Boolean (default: false),
  createdBy: ObjectId (ref: 'User'),
  createdAt: Date,
  updatedAt: Date
}
```

### Inquiry Model Schema
```javascript
{
  userId: ObjectId (ref: 'User'),
  name: String (required),
  email: String (required),
  phone: String (required),
  message: String (required, 10-500 characters),
  businessType: String (enum: ['E-commerce', 'Interior Designer', 'Makeup Artist', 'Travel Agent', 'Other']),
  status: String (enum: ['New', 'In Progress', 'Completed', 'Archived'], default: 'New'),
  resolved: Boolean (default: false),
  cardGenerated: Boolean (default: false),
  cardId: ObjectId (ref: 'Card'),
  adminNotes: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### Appointment Model Schema
```javascript
{
  userId: ObjectId (ref: 'User'),
  cardId: ObjectId (ref: 'Card'),
  name: String (required),
  email: String (required),
  phone: String (required),
  message: String (required, 10-500 characters),
  status: String (enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'], default: 'Pending'),
  appointmentDate: Date (optional),
  appointmentTime: String (optional),
  adminNotes: String (optional),
  responded: Boolean (default: false),
  response: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

### Media Model Schema
```javascript
{
  filename: String (required),
  originalName: String (required),
  mimeType: String (required),
  size: Number (required),
  url: String (required),
  uploadedBy: ObjectId (ref: 'User'),
  createdAt: Date
}
```

## 🔐 Authentication Endpoints

### 1. User Registration
- **POST** `/api/auth/register`
- **Description**: Create a new user account
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1234567890",
    "businessType": "E-commerce"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Account created successfully",
    "data": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "businessType": "E-commerce",
      "token": "jwt_token_here"
    }
  }
  ```

### 2. User Login
- **POST** `/api/auth/login`
- **Description**: Login with email and password
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "token": "jwt_token_here"
    }
  }
  ```

### 3. Set Password
- **POST** `/api/auth/set-password`
- **Description**: Set password for existing user
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "newpassword123"
  }
  ```

### 4. Get User Profile
- **GET** `/api/auth/profile`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get complete user profile
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "businessType": "E-commerce",
      "inquiries": [/* user's inquiries */],
      "savedCards": [/* user's saved cards */],
      "appointments": [/* user's appointments */],
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### 5. Admin Login
- **POST** `/api/auth/admin-login`
- **Description**: Admin login for system management
- **Body**:
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```

## 👥 User Management Endpoints

### 1. Get All Users
- **GET** `/api/users`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get paginated list of users
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `search`: Search by name or email
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "users": [/* array of users */],
      "pagination": {
        "currentPage": 1,
        "totalPages": 5,
        "totalUsers": 50,
        "hasNext": true,
        "hasPrev": false
      }
    }
  }
  ```

### 2. Get User by ID
- **GET** `/api/users/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get specific user with populated data

### 3. Update User
- **PUT** `/api/users/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Update user information
- **Body**:
  ```json
  {
    "name": "Updated Name",
    "email": "newemail@example.com",
    "phone": "+9876543210",
    "businessType": "Interior Designer",
    "isActive": true
  }
  ```

### 4. Delete User
- **DELETE** `/api/users/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Delete user (cannot delete users with existing inquiries)

### 5. Get User's Saved Cards
- **GET** `/api/users/:id/saved-cards`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get all cards saved by a specific user

### 6. Save Card for User
- **POST** `/api/users/:id/save-card`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Save a card for a specific user
- **Body**:
  ```json
  {
    "cardId": "card_object_id"
  }
  ```

### 7. Remove Saved Card
- **DELETE** `/api/users/:id/saved-cards/:cardId`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Remove a card from user's saved cards

## 📝 Inquiry Management Endpoints

### 1. Submit Inquiry
- **POST** `/api/inquiries`
- **Headers**: `Authorization: Bearer <token>` (required)
- **Description**: Submit inquiry (requires user to be logged in)
- **Body**:
  ```json
  {
    "phone": "+1234567890",
    "message": "I need a digital business card for my e-commerce store",
    "businessType": "E-commerce"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Inquiry submitted successfully",
    "data": {
      "_id": "inquiry_id",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "message": "I need a digital business card for my e-commerce store",
      "businessType": "E-commerce",
      "status": "New",
      "user": {
        "id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      }
    }
  }
  ```

### 2. Get All Inquiries
- **GET** `/api/inquiries`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get paginated list of inquiries
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `status`: Filter by status
  - `businessType`: Filter by business type
  - `resolved`: Filter by resolved status

### 3. Get Inquiry by ID
- **GET** `/api/inquiries/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get specific inquiry with user data

### 4. Update Inquiry
- **PUT** `/api/inquiries/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Update inquiry details
- **Body**:
  ```json
  {
    "status": "In Progress",
    "adminNotes": "Working on card generation",
    "resolved": false,
    "cardGenerated": true,
    "cardId": "card_object_id"
  }
  ```

### 5. Delete Inquiry
- **DELETE** `/api/inquiries/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Delete inquiry

### 6. Get Inquiry Statistics
- **GET** `/api/inquiries/stats`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get inquiry statistics
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "totalInquiries": 100,
      "newInquiries": 15,
      "inProgressInquiries": 25,
      "completedInquiries": 50,
      "archivedInquiries": 10,
      "resolvedInquiries": 60,
      "cardGeneratedInquiries": 40,
      "businessTypeStats": {
        "E-commerce": 30,
        "Interior Designer": 25,
        "Makeup Artist": 20,
        "Travel Agent": 15,
        "Other": 10
      }
    }
  }
  ```

## 📅 Appointment Management Endpoints

### 1. Create Appointment
- **POST** `/api/appointments`
- **Description**: Create new appointment (public)
- **Body**:
  ```json
  {
    "cardId": "card_object_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "message": "I would like to schedule a consultation",
    "appointmentDate": "2024-01-15",
    "appointmentTime": "2:00 PM"
  }
  ```

### 2. Get All Appointments
- **GET** `/api/appointments`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get paginated list of appointments
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `status`: Filter by status
  - `userId`: Filter by user ID
  - `cardId`: Filter by card ID

### 3. Get Appointment by ID
- **GET** `/api/appointments/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get specific appointment with user and card data

### 4. Update Appointment
- **PUT** `/api/appointments/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Update appointment details
- **Body**:
  ```json
  {
    "status": "Confirmed",
    "appointmentDate": "2024-01-15",
    "appointmentTime": "2:00 PM",
    "adminNotes": "Confirmed for 2 PM",
    "responded": true,
    "response": "Your appointment has been confirmed for 2 PM on January 15th"
  }
  ```

### 5. Delete Appointment
- **DELETE** `/api/appointments/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Delete appointment

### 6. Get Appointment Statistics
- **GET** `/api/appointments/stats`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get appointment statistics
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "totalAppointments": 100,
      "pendingAppointments": 20,
      "confirmedAppointments": 50,
      "cancelledAppointments": 10,
      "completedAppointments": 20,
      "respondedAppointments": 70,
      "unrespondedAppointments": 30
    }
  }
  ```

## 🎨 Card Management Endpoints

### 1. Get All Cards
- **GET** `/api/cards`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get paginated list of cards
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `category`: Filter by category
  - `search`: Search by name or description

### 2. Get Card by ID
- **GET** `/api/cards/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get specific card details

### 3. Create Card
- **POST** `/api/cards`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Create new card
- **Body**:
  ```json
  {
    "name": "My Business Card",
    "categoryId": "ecommerce",
    "templateId": "ecommerce-default",
    "data": {
      "storeName": "My Store",
      "email": "contact@mystore.com",
      "phone": "+1234567890"
    },
    "customizations": {
      "background": "#ffffff",
      "primaryColor": "#3B82F6"
    }
  }
  ```

### 4. Update Card
- **PUT** `/api/cards/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Update card details

### 5. Delete Card
- **DELETE** `/api/cards/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Delete card

## 📁 Category Management Endpoints

### 1. Get All Categories
- **GET** `/api/categories`
- **Description**: Get all available card categories
- **Response**:
  ```json
  {
    "success": true,
    "data": [
      {
        "categoryId": "ecommerce",
        "categoryName": "E-commerce",
        "description": "Digital visiting card for e-commerce businesses",
        "icon": "🛒",
        "templates": [/* array of templates */]
      }
    ]
  }
  ```

### 2. Get Category by ID
- **GET** `/api/categories/:id`
- **Description**: Get specific category with templates

### 3. Get Templates by Category
- **GET** `/api/categories/:categoryId/templates`
- **Description**: Get templates for a specific category

### 4. Get Specific Template
- **GET** `/api/categories/:categoryId/templates/:templateId`
- **Description**: Get specific template details

## 📊 Media Management Endpoints

### 1. Upload Media
- **POST** `/api/media/upload`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Upload media files
- **Body**: FormData with file
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "media_id",
      "filename": "image.jpg",
      "originalName": "my-image.jpg",
      "mimeType": "image/jpeg",
      "size": 1024000,
      "url": "https://cloudinary.com/image.jpg",
      "uploadedBy": "user_id",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### 2. Get All Media
- **GET** `/api/media`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get paginated list of media files
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `search`: Search by filename

### 3. Get Media by ID
- **GET** `/api/media/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Get specific media file details

### 4. Delete Media
- **DELETE** `/api/media/:id`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Delete media file

## 🔧 Validation Rules

### Business Types
Valid business types for inquiries and appointments:
- `E-commerce`
- `Interior Designer`
- `Makeup Artist`
- `Travel Agent`
- `Other`

### Inquiry Status
- `New` (default)
- `In Progress`
- `Completed`
- `Archived`

### Appointment Status
- `Pending` (default)
- `Confirmed`
- `Cancelled`
- `Completed`

## 🚨 Error Responses

### Validation Error
```json
{
  "success": false,
  "message": "Validation errors",
  "errors": [
    {
      "msg": "Please provide a valid email",
      "param": "email",
      "value": "invalid-email"
    }
  ]
}
```

### Authentication Error
```json
{
  "success": false,
  "error": "Not authorized, token failed"
}
```

### Not Found Error
```json
{
  "success": false,
  "error": "User not found"
}
```

## 🔐 Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📝 Rate Limiting

- Public endpoints: 100 requests per hour
- Authenticated endpoints: 1000 requests per hour
- Admin endpoints: 5000 requests per hour

## 📱 Frontend Integration Examples

### User Registration Flow
```javascript
// 1. User signs up
const signup = async (userData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  return response.json();
};

// 2. User logs in
const login = async (email, password) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
};

// 3. Submit inquiry (requires user to be logged in)
const submitInquiry = async (inquiryData) => {
  const token = localStorage.getItem('token');
  
  if (!token) {
    throw new Error('User must be logged in to submit inquiries');
  }
  
  const response = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(inquiryData)
  });
  return response.json();
};
```

### Card Management
```javascript
// Create a new card
const createCard = async (cardData) => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('/api/cards', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(cardData)
  });
  return response.json();
};

// Save card for user
const saveCard = async (cardId) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('auth'));
  
  const response = await fetch(`/api/users/${user.user._id}/save-card`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ cardId })
  });
  return response.json();
};
```

### Media Upload
```javascript
// Upload media file
const uploadMedia = async (file) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/media/upload', {
    method: 'POST',
    headers: { 
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });
  return response.json();
};
```

This comprehensive API documentation covers all the endpoints and functionality available in your card generation system! 🚀
