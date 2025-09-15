# Card Generator Application

A dynamic business card generator with admin panel, supporting multiple categories and customizable templates.

## 🚀 Features

- **Dynamic Card Generation**: Create cards based on configurable templates
- **Multiple Categories**: Business, Events, E-commerce, Creative categories
- **Template Types**: Static and Custom templates with different customization options
- **Admin Panel**: Dashboard with statistics and management tools
- **Public Access**: Public card generator and card viewing
- **MongoDB Integration**: Scalable data storage with Mongoose ODM

## 📁 Project Structure

### Frontend (`/client`)
```
client/
├── src/
│   ├── api/                    # API service functions
│   │   ├── auth.js            # Authentication API calls
│   │   ├── cards.js           # Card management API calls
│   │   └── categories.js      # Category and template API calls
│   ├── components/            # React components
│   │   ├── cards/             # Card template components
│   │   │   ├── CorporateCard.jsx
│   │   │   ├── CreativeCard.jsx
│   │   │   ├── EcommerceCard.jsx
│   │   │   ├── EventCard.jsx
│   │   │   └── HealthcareCard.jsx
│   │   ├── AuthScreen.jsx     # Login/authentication screen
│   │   ├── BusinessCardPreview.jsx  # Card preview component
│   │   ├── BusinessDirectory.jsx    # Business directory listing
│   │   ├── CardGenerator.jsx        # Legacy card generator
│   │   ├── CardGeneratorLanding.jsx # Public landing page
│   │   ├── CardSelector.jsx         # Template selection
│   │   ├── Dashboard.jsx            # Admin dashboard
│   │   ├── DynamicCardGenerator.jsx # Main dynamic generator
│   │   ├── LoginForm.jsx            # Login form component
│   │   ├── PublicCardViewer.jsx     # Public card display
│   │   └── Sidebar.jsx              # Navigation sidebar
│   ├── types/                 # Type definitions
│   │   ├── cardLayouts.js     # Card layout configurations
│   │   └── cardTemplates.js   # Template definitions
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Frontend dependencies
├── tailwind.config.js        # Tailwind CSS configuration
└── vite.config.js           # Vite build configuration
```

### Backend (`/server`)
```
server/
├── config/
│   └── db.js                 # Database connection configuration
├── controllers/              # Request handlers
│   ├── authController.js     # Authentication logic
│   ├── cardController.js     # Card CRUD operations
│   └── submissionController.js # Form submission handling
├── middleware/
│   └── authMiddleware.js     # Authentication middleware
├── models/                   # Mongoose schemas
│   ├── Card.js              # Card data model
│   ├── Category.js          # Category and template model
│   ├── Submission.js        # Form submission model
│   ├── Template.js          # Legacy template model
│   └── User.js              # User authentication model
├── routes/                   # API routes
│   ├── authRoutes.js        # Authentication endpoints
│   ├── cardRoutes.js        # Card management endpoints
│   ├── index.js             # Main router configuration
│   └── submissionRoutes.js  # Form submission endpoints
├── services/
│   └── emailService.js      # Email notification service
├── utils/                    # Utility functions
│   ├── exportCSV.js         # CSV export functionality
│   └── generateQR.js        # QR code generation
├── scripts/
│   └── seedCategories.js    # Database seeding script
├── package.json             # Backend dependencies
└── server.js                # Express server entry point
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone and Install Dependencies
```bash
git clone <repository-url>
cd card-gen

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Configuration
Create a `.env` file in the server directory:
```env
MONGO_URI=mongodb://localhost:27017/card-gen
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/cardgen

PORT=5000
JWT_SECRET=your-jwt-secret-key
NODE_ENV=development
```

Create a `.env` file in the client directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Database Setup
```bash
cd server
node scripts/seedCategories.js
```

### 4. Start the Application
```bash
# Terminal 1 - Start backend server
cd server
npm start

# Terminal 2 - Start frontend development server
cd client
npm run dev
```

## 📊 Database Schema

### Category Model
```javascript
{
  categoryId: String,        // Unique identifier (e.g., 'business')
  categoryName: String,      // Display name (e.g., 'Business')
  description: String,       // Category description
  icon: String,              // Emoji or icon identifier
  order: Number,             // Display order
  isActive: Boolean,         // Whether category is active
  templates: [TemplateSchema] // Array of templates
}
```

### Template Schema
```javascript
{
  templateId: String,        // Unique template ID
  type: String,              // 'static' or 'custom'
  name: String,              // Template display name
  description: String,       // Template description
  icon: String,              // Template icon
  preview: String,           // Preview description
  fields: [FieldSchema],     // Form field definitions
  customizableOptions: {     // Only for 'custom' type
    background: {
      type: String,          // 'color', 'image', 'gradient'
      default: String,       // Default value
      options: [String]      // Available options
    },
    icons: {
      type: String,          // 'select', 'upload'
      options: [Object],     // Available icon options
      default: String        // Default selection
    }
  },
  sampleData: Object,        // Sample data for preview
  isActive: Boolean,         // Whether template is active
  isDefault: Boolean         // Whether it's the default template
}
```

### Field Schema
```javascript
{
  name: String,              // Field name (e.g., 'email')
  type: String,              // Field type (text, email, tel, etc.)
  label: String,             // Display label
  required: Boolean,         // Whether field is required
  placeholder: String,       // Placeholder text
  options: [Object],         // For select fields
  validation: {              // Validation rules
    minLength: Number,
    maxLength: Number,
    pattern: String,
    min: Number,
    max: Number
  }
}
```

## 🆕 Adding a New Category

### Step 1: Create Category Data
Add your new category to `server/scripts/seedCategories.js`:

```javascript
const categoriesData = [
  // ... existing categories
  {
    categoryId: 'healthcare',
    categoryName: 'Healthcare',
    description: 'Medical and healthcare professional cards',
    icon: '🏥',
    order: 5,
    isActive: true,
    templates: [
      {
        templateId: 'healthcare-doctor',
        type: 'static',
        name: 'Doctor Card',
        description: 'Professional medical practitioner card',
        icon: '👨‍⚕️',
        preview: 'Clean medical professional layout',
        fields: [
          { 
            name: 'name', 
            type: 'text', 
            label: 'Full Name', 
            required: true, 
            placeholder: 'Dr. John Smith' 
          },
          { 
            name: 'specialty', 
            type: 'text', 
            label: 'Medical Specialty', 
            required: true, 
            placeholder: 'Cardiology' 
          },
          { 
            name: 'hospital', 
            type: 'text', 
            label: 'Hospital/Clinic', 
            required: true, 
            placeholder: 'City General Hospital' 
          },
          { 
            name: 'email', 
            type: 'email', 
            label: 'Email', 
            required: true, 
            placeholder: 'dr.smith@hospital.com' 
          },
          { 
            name: 'phone', 
            type: 'tel', 
            label: 'Phone', 
            placeholder: '+1-555-0123' 
          },
          { 
            name: 'license', 
            type: 'text', 
            label: 'Medical License', 
            placeholder: 'MD-12345' 
          }
        ],
        sampleData: {
          name: 'Dr. Sarah Johnson',
          specialty: 'Pediatrics',
          hospital: 'Children\'s Medical Center',
          email: 'sarah.johnson@childrensmedical.com',
          phone: '+1-555-0123',
          license: 'MD-67890'
        },
        isActive: true,
        isDefault: true
      },
      {
        templateId: 'healthcare-custom',
        type: 'custom',
        name: 'Customizable Healthcare Card',
        description: 'Fully customizable medical professional card',
        icon: '🎨',
        preview: 'Modern medical card with customization options',
        fields: [
          // ... same fields as above
        ],
        customizableOptions: {
          background: { 
            type: 'color', 
            options: ['#ffffff', '#f0f9ff', '#ecfdf5', '#fef2f2', '#f8fafc'], 
            default: '#ffffff' 
          },
          icons: { 
            type: 'select', 
            options: [
              { value: 'medical', label: 'Medical' },
              { value: 'modern', label: 'Modern' },
              { value: 'minimal', label: 'Minimal' }
            ],
            default: 'medical'
          }
        },
        sampleData: {
          // ... same sample data
        },
        isActive: true
      }
    ]
  }
];
```

### Step 2: Update the Seeding Script
The seeding script will automatically include your new category when you run it.

### Step 3: Run the Seeding Script
```bash
cd server
node scripts/seedCategories.js
```

### Step 4: Create Card Component (Optional)
If you want a custom card component for your category, create it in `client/src/components/cards/`:

```javascript
// client/src/components/cards/HealthcareCard.jsx
import React from 'react';

const HealthcareCard = ({ data, customizations = {} }) => {
  return (
    <div className="healthcare-card">
      {/* Your custom card design */}
      <h2>{data.name}</h2>
      <p>{data.specialty}</p>
      <p>{data.hospital}</p>
      {/* ... other fields */}
    </div>
  );
};

export default HealthcareCard;
```

### Step 5: Update Card Generator (If Needed)
The `DynamicCardGenerator` component automatically handles new categories and templates, so no changes are needed unless you want custom validation or UI behavior.

## 🔧 API Endpoints

### Categories
- `GET /api/categories` - Get all active categories
- `GET /api/categories/:categoryId` - Get specific category
- `GET /api/categories/:categoryId/templates` - Get templates for category

### Cards
- `GET /api/cards` - Get all cards
- `POST /api/cards` - Create new card
- `GET /api/cards/:cardId` - Get specific card
- `PUT /api/cards/:cardId` - Update card
- `DELETE /api/cards/:cardId` - Delete card

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

## 🎨 Customization

### Adding New Field Types
1. Update the `FieldSchema` enum in `server/models/Category.js`
2. Add validation logic in the `validateTemplateData` method
3. Update the form rendering logic in `DynamicCardGenerator.jsx`

### Adding New Customization Options
1. Update the `CustomizableOptionsSchema` in `server/models/Category.js`
2. Add UI controls in `DynamicCardGenerator.jsx`
3. Apply customizations in the card preview components

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy the 'dist' folder
```

### Backend (Railway/Heroku)
```bash
cd server
# Set environment variables
# Deploy the server directory
```

## 📝 Development Notes

- The application uses React Router for client-side navigation
- MongoDB is used for data persistence with Mongoose ODM
- Tailwind CSS provides styling
- Vite is used for frontend build tooling
- Express.js powers the backend API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
