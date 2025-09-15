# Dynamic Card Generator - Implementation Guide

## 🎯 Overview

The card generator has been completely refactored to support dynamic data integration with both pre-filled and fresh card creation flows. The system is now schema-driven and supports multiple card layouts with static and customizable versions per category.

## 🏗️ Architecture

### Backend Schema Structure
- **Categories Collection**: Each category contains multiple templates
- **Templates**: Both "static" and "custom" types with field definitions
- **Cards**: Reference category and template with flexible data storage

### Frontend Components
- **DynamicCardGenerator**: Main component for card creation
- **CardGeneratorLanding**: Public landing page for external users
- **PublicCardViewer**: Displays generated cards publicly

## 🚀 Getting Started

### 1. Run Database Migration
```bash
cd server
node scripts/runMigration.js
```

This will:
- Create 5 categories (Business, Events, E-commerce, Creative, Healthcare)
- Add 8 templates (mix of static and custom)
- Set up all necessary indexes

### 2. Start the Application
```bash
# Backend
cd server
npm start

# Frontend
cd client
npm run dev
```

## 📱 Usage Scenarios

### Scenario 1: Pre-filled Data from Form Submission
```javascript
// URL with pre-filled data
/card-generator?categoryId=business&name=John%20Doe&email=john@company.com&phone=555-0123

// Programmatic navigation with state
navigate('/card-generator', {
  state: {
    categoryId: 'business',
    name: 'John Doe',
    email: 'john@company.com',
    phone: '555-0123'
  }
});
```

**Flow:**
1. User lands on generator with pre-filled data
2. Category auto-selected based on `categoryId`
3. Default template auto-selected
4. Form fields pre-populated with provided data
5. User can modify and save

### Scenario 2: Fresh Card Creation
```javascript
// Direct navigation to generator
navigate('/card-generator');
```

**Flow:**
1. User sees category selection
2. After category selection, templates load
3. User fills empty form
4. Preview and save

## 🔧 API Endpoints

### Categories
- `GET /api/categories` - Get all active categories
- `GET /api/categories/:categoryId` - Get specific category
- `GET /api/categories/:categoryId/templates` - Get templates by category
- `GET /api/categories/:categoryId/templates/:templateId` - Get specific template

### Cards
- `POST /api/cards` - Create new card
- `PUT /api/cards/:id` - Update existing card
- `GET /api/cards/:id` - Get card by ID (public)

### Validation
- `POST /api/categories/:categoryId/templates/:templateId/validate` - Validate card data

## 📊 Template Structure

### Static Templates
```json
{
  "templateId": "business_static_1",
  "type": "static",
  "name": "Classic Business Card",
  "fields": [
    {
      "name": "fullName",
      "type": "text",
      "label": "Full Name",
      "required": true
    }
  ],
  "layout": { ... },
  "theme": { ... }
}
```

### Custom Templates
```json
{
  "templateId": "business_custom_1",
  "type": "custom",
  "name": "Customizable Business Card",
  "fields": [ ... ],
  "customizableOptions": {
    "background": {
      "type": "color",
      "default": "#ffffff"
    },
    "icons": {
      "type": "select",
      "options": [...]
    },
    "extraSections": [...]
  }
}
```

## 🎨 Field Types Supported

- `text` - Single line text input
- `email` - Email input with validation
- `tel` - Phone number input
- `textarea` - Multi-line text input
- `image` - File upload for images
- `url` - URL input with validation
- `select` - Dropdown selection
- `checkbox` - Boolean checkbox
- `date` - Date picker
- `number` - Numeric input

## 🔄 Card Creation Flow

### 1. Data Flow
```
User Input → Validation → API → Database → Public URL
```

### 2. Validation Process
1. Client-side validation on field change
2. Server-side validation before save
3. Template-specific field validation
4. Required field checking

### 3. Save Process
1. Validate all form data
2. Create/update card in database
3. Generate QR code
4. Redirect to public card URL

## 🌐 Public Access

### Landing Page
- **URL**: `/`
- **Purpose**: Public entry point for card creation
- **Features**: Quick start form, category selection, pre-fill data

### Card Generator
- **URL**: `/card-generator`
- **Purpose**: Main card creation interface
- **Features**: Dynamic form, preview, save

### Public Card Viewer
- **URL**: `/cards/:cardId`
- **Purpose**: Display generated cards publicly
- **Features**: Share, download, view analytics

## 🔧 Customization Options

### For Custom Templates
- **Background**: Color, image, or gradient
- **Icons**: Select from predefined options
- **Extra Sections**: Optional sections like gallery, services
- **Layout**: Vertical, horizontal, or grid
- **Typography**: Font family, size, weight

## 📈 Analytics & Tracking

- View count tracking
- Last viewed timestamp
- Public/private status
- QR code generation
- Shareable links

## 🚀 Deployment Notes

### Environment Variables
```env
MONGODB_URI=mongodb://localhost:27017/card-gen
VITE_API_URL=http://localhost:3001/api
FRONTEND_URL=http://localhost:5173
```

### Database Indexes
- `categoryId` + `templateId` (compound)
- `isPublic` (for public cards)
- `userId` + `status` (for user cards)

## 🧪 Testing

### Test Scenarios
1. **Pre-filled Flow**: Navigate with query params
2. **Fresh Creation**: Start from empty form
3. **Validation**: Test required fields and data types
4. **Customization**: Test custom template options
5. **Public Viewing**: Test card display and sharing

### Sample Test Data
```javascript
// Pre-filled data for testing
const testData = {
  categoryId: 'business',
  name: 'John Doe',
  email: 'john@company.com',
  phone: '+1-555-0123',
  company: 'Tech Corp',
  title: 'CEO'
};
```

## 🔄 Migration from Old System

The new system is backward compatible with existing cards. Old cards will continue to work, but new cards should use the dynamic system.

### Migration Steps
1. Run the database migration script
2. Update frontend to use new components
3. Test both old and new card creation flows
4. Gradually migrate users to new system

## 📝 Future Enhancements

- Real-time preview updates
- Advanced customization options
- Template marketplace
- Bulk card generation
- Analytics dashboard
- Mobile app integration

## 🆘 Troubleshooting

### Common Issues
1. **Categories not loading**: Check API connection and database
2. **Validation errors**: Verify field types and required fields
3. **Save failures**: Check authentication and data format
4. **Preview not working**: Ensure template data is valid

### Debug Steps
1. Check browser console for errors
2. Verify API endpoints are responding
3. Check database connection
4. Validate form data format
5. Test with sample data

## 📞 Support

For issues or questions:
1. Check the console logs
2. Verify API responses
3. Test with sample data
4. Review the schema structure
5. Check the migration status

---

**Status**: ✅ Complete and Ready for Production
**Version**: 2.0.0
**Last Updated**: December 2024
