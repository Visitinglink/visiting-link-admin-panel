# Share and Save Card Functionality

This document describes the implementation of the share and save functionality for digital business cards.

## Overview

Users can now:
1. **Share** cards using the native share API or copy link to clipboard
2. **Save** cards to their account (requires login/registration)
3. **View** their saved cards in their profile

## Features Implemented

### 1. Share Functionality
- **Native Share API**: Uses `navigator.share()` when available
- **Fallback**: Copies card URL to clipboard when native sharing isn't supported
- **Share Content**: Includes card title, description, and URL

### 2. Save Functionality
- **Authentication Required**: Users must login or register to save cards
- **Modal Interface**: Clean login/registration modal appears when save is clicked
- **Visual Feedback**: Save button changes appearance based on save status
- **Duplicate Prevention**: Prevents saving the same card multiple times

### 3. User Authentication
- **Registration**: New users can create accounts with email/password
- **Login**: Existing users can login with email/password
- **Optional Fields**: Phone number and business type are optional
- **Secure Storage**: Authentication tokens stored securely in localStorage

## API Endpoints Used

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Card Management
- `POST /api/users/:id/save-card` - Save card for user (protected)
- `GET /api/users/:id/saved-cards` - Get user's saved cards (protected)
- `DELETE /api/users/:id/saved-cards/:cardId` - Remove saved card (protected)

## Components Created

### 1. UserAuthModal.jsx
- Modal component for user login/registration
- Toggle between login and registration modes
- Form validation and error handling
- Responsive design with icons

### 2. AuthContext.jsx
- React context for managing authentication state
- Provides user data and authentication status
- Handles login/logout functionality

### 3. Updated PublicCardViewer.jsx
- Added share and save buttons
- Integrated authentication modal
- Real-time save status updates
- Visual feedback for user actions

## Usage Flow

### For Anonymous Users:
1. User views a public card
2. Clicks "Share" → Card URL is shared/copied
3. Clicks "Save" → Authentication modal appears
4. User registers/logs in → Card is automatically saved
5. Success message is shown

### For Authenticated Users:
1. User views a public card
2. Clicks "Share" → Card URL is shared/copied
3. Clicks "Save" → Card is saved immediately (if not already saved)
4. Button shows "Saved" status with checkmark

## Technical Implementation

### Frontend
- **React Context**: Manages global authentication state
- **Local Storage**: Persists authentication tokens
- **API Integration**: Seamless communication with backend
- **Error Handling**: Comprehensive error messages and fallbacks

### Backend
- **JWT Authentication**: Secure token-based authentication
- **User Model**: Extended with savedCards array
- **Protected Routes**: Authentication middleware for sensitive operations
- **Validation**: Input validation for all user operations

## Security Considerations

- **Password Hashing**: Passwords are hashed using bcrypt
- **JWT Tokens**: Secure token-based authentication
- **Input Validation**: All inputs are validated and sanitized
- **Protected Routes**: Sensitive operations require authentication
- **CORS**: Proper CORS configuration for API access

## Future Enhancements

1. **Social Login**: Integration with Google/Facebook login
2. **Card Collections**: Organize saved cards into collections
3. **Sharing Analytics**: Track how often cards are shared
4. **Export Functionality**: Export saved cards as PDF/contact
5. **Notifications**: Email notifications for saved cards updates

## Testing

To test the functionality:

1. **Start the server**: `npm run dev` in server directory
2. **Start the client**: `npm run dev` in client directory
3. **Visit a card**: Navigate to `/cards/:cardId`
4. **Test sharing**: Click share button
5. **Test saving**: Click save button and create account
6. **Verify save**: Check that card appears in saved cards

## Dependencies Added

### Frontend
- No new dependencies (uses existing React Router and Lucide icons)

### Backend
- No new dependencies (uses existing JWT and bcrypt)

## File Structure

```
client/src/
├── components/
│   ├── UserAuthModal.jsx (new)
│   └── PublicCardViewer.jsx (updated)
├── contexts/
│   └── AuthContext.jsx (new)
├── api/
│   └── auth.js (updated)
└── main.jsx (updated)

server/
├── controllers/
│   ├── authController.js (existing)
│   └── userController.js (existing)
├── models/
│   └── User.js (existing)
└── routes/
    ├── authRoutes.js (existing)
    └── userRoutes.js (existing)
```

This implementation provides a complete, secure, and user-friendly way for users to share and save digital business cards.
