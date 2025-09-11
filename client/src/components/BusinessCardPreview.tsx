import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Clock, 
  Share2, 
  QrCode, 
  Edit3,
  Phone,
  Mail,
  Globe,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  User,
  Briefcase,
  Image,
  Calendar,
  Smartphone,
  MessageSquare
} from 'lucide-react';
import QRCode from 'react-qr-code';
import { CARD_LAYOUTS, CARD_THEMES, DEFAULT_LAYOUT, DEFAULT_THEME } from '../types/cardLayouts';

interface Business {
  _id: string;
  name: string;
  title?: string;
  email?: string;
  phone?: string;
  status: 'Pending' | 'Completed' | 'Draft' | 'Published' | 'Archived';
  createdAt: string;
  company?: string;
  customizedCard?: {
    _id: string;
    name: string;
    title?: string;
    company?: string;
    tagline?: string;
    profilePic?: string;
    email?: string;
    phone?: string;
    website?: string;
    location?: string;
    address?: string;
    about?: string;
    services?: string[];
    portfolio?: Array<{ title: string; description: string; image: string }>;
    appointments?: Array<{ day: string; time: string; available: boolean }>;
    appDownload?: {
      appName: string;
      description: string;
      playStoreUrl: string;
      appStoreUrl: string;
    };
    social?: {
      facebook: string;
      instagram: string;
      linkedin: string;
      twitter: string;
    };
    contactForm?: {
      title: string;
      description: string;
      fields: string[];
    };
    design?: {
      colors?: {
        background?: string;
        text?: string;
        accent?: string;
      };
      fontFamily?: string;
      theme?: string;
    };
    layout?: {
      sectionOrder?: string[];
      cardLayout?: string;
    };
  };
}

interface CardData {
  name: string;
  title: string;
  company: string;
  tagline: string;
  profilePic: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  address: string;
  about: string;
  services: string[];
  portfolio: Array<{ title: string; description: string; image: string }>;
  appointments: Array<{ day: string; time: string; available: boolean }>;
  appDownload: {
    appName: string;
    description: string;
    playStoreUrl: string;
    appStoreUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  contactForm: {
    title: string;
    description: string;
    fields: string[];
  };
}

interface BusinessCardPreviewProps {
  business: Business;
  onClose: () => void;
  onStatusChange: (businessId: string, newStatus: 'Pending' | 'Completed') => void;
  onEditCard?: (businessData: CardData, submissionId?: string, customizedCardId?: string) => void;
}

const BusinessCardPreview: React.FC<BusinessCardPreviewProps> = ({
  business,
  onClose,
  onStatusChange,
  onEditCard
}) => {
  const [showQR, setShowQR] = useState(false);
  const [shareableLink] = useState(`https://cardgen.demo/card/${business._id}`);

  // Determine layout and theme
  const selectedLayout = business.customizedCard?.layout?.cardLayout 
    ? CARD_LAYOUTS.find(l => l.id === business.customizedCard?.layout?.cardLayout) || DEFAULT_LAYOUT
    : DEFAULT_LAYOUT;
  
  const selectedTheme = business.customizedCard?.design?.theme 
    ? CARD_THEMES.find(t => t.id === business.customizedCard?.design?.theme) || DEFAULT_THEME
    : DEFAULT_THEME;

  // Use customized card data if available, otherwise use default data
  const cardData = business.customizedCard ? {
    // Use customized card data
    name: business.customizedCard.name || business.name,
    title: business.customizedCard.title || business.title || "Professional",
    company: business.customizedCard.company || business.company || "Company",
    tagline: business.customizedCard.tagline || "Building Better Business",
    profilePic: business.customizedCard.profilePic || "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
    
    // Contact Details
    email: business.customizedCard.email || business.email || "email@example.com",
    phone: business.customizedCard.phone || business.phone || "+1 (555) 000-0000",
    website: business.customizedCard.website || "www.example.com",
    
    // Location
    location: business.customizedCard.location || "City, State",
    address: business.customizedCard.address || "123 Main Street, City, State 12345",
    
    // About
    about: business.customizedCard.about || "Professional with expertise in their field.",
    
    // Services
    services: business.customizedCard.services || ["Service 1", "Service 2", "Service 3"],
    
    // Portfolio
    portfolio: business.customizedCard.portfolio || [
      { title: 'Project 1', description: 'Description of project', image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' }
    ],
    
    // Appointments
    appointments: business.customizedCard.appointments || [
      { day: 'Monday', time: '9:00 AM - 5:00 PM', available: true },
      { day: 'Tuesday', time: '9:00 AM - 5:00 PM', available: true }
    ],
    
    // App Download
    appDownload: business.customizedCard.appDownload || {
      appName: 'Mobile App',
      description: 'Download our mobile app',
      playStoreUrl: '#',
      appStoreUrl: '#'
    },
    
    // Social Media
    social: business.customizedCard.social || {
      facebook: "",
      instagram: "",
      linkedin: "",
      twitter: ""
    },
    
    // Contact Form
    contactForm: business.customizedCard.contactForm || {
      title: 'Get In Touch',
      description: 'Send me a message',
      fields: ['Name', 'Email', 'Message']
    }
  } : {
    // Default card data for submissions without customization
    name: business.name,
    title: business.title || "Professional",
    company: business.company || "Company",
    tagline: "Building Better Business",
    profilePic: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1",
    
    // Contact Details
    email: business.email || "email@example.com",
    phone: business.phone || "+1 (555) 000-0000",
    website: "www.example.com",
    
    // Location
    location: "City, State",
    address: "123 Main Street, City, State 12345",
    
    // About
    about: "Professional with expertise in their field.",
    
    // Services
    services: ["Service 1", "Service 2", "Service 3"],
    
    // Portfolio
    portfolio: [
      { title: 'Project 1', description: 'Description of project', image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' }
    ],
    
    // Appointments
    appointments: [
      { day: 'Monday', time: '9:00 AM - 5:00 PM', available: true },
      { day: 'Tuesday', time: '9:00 AM - 5:00 PM', available: true }
    ],
    
    // App Download
    appDownload: {
      appName: 'Mobile App',
      description: 'Download our mobile app',
      playStoreUrl: '#',
      appStoreUrl: '#'
    },
    
    // Social Media
    social: {
      facebook: "",
      instagram: "",
      linkedin: "",
      twitter: ""
    },
    
    // Contact Form
    contactForm: {
      title: 'Get In Touch',
      description: 'Send me a message',
      fields: ['Name', 'Email', 'Message']
    }
  };

  const handleStatusToggle = () => {
    const newStatus = business.status === 'Pending' ? 'Completed' : 'Pending';
    onStatusChange(business._id, newStatus);
  };

  const copyShareableLink = () => {
    navigator.clipboard.writeText(shareableLink);
    // You could add a toast notification here
  };

  const handleEditCard = () => {
    if (onEditCard) {
      // Pass the submission ID and customized card ID (if exists) along with the card data
      const customizedCardId = business.customizedCard?._id;
      console.log('BusinessCardPreview - Full business object:', business);
      console.log('BusinessCardPreview - business.customizedCard:', business.customizedCard);
      console.log('BusinessCardPreview - customizedCardId:', customizedCardId);
      console.log('BusinessCardPreview - business._id (submissionId):', business._id);
      onEditCard(cardData, business._id, customizedCardId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Business Card Preview</h2>
            <p className="text-gray-600">{business.name} - {business.company || 'Company'}</p>
            {business.customizedCard && (
              <div className="mt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  ✨ Customized Card
                </span>
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {/* Business Card Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Card Design</h3>
              {business.customizedCard?.design?.colors && (
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-4 h-4 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: business.customizedCard.design.colors.background }}
                  ></div>
                  <div 
                    className="w-4 h-4 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: business.customizedCard.design.colors.text }}
                  ></div>
                  <span className="text-xs text-gray-600">Custom Colors</span>
                </div>
              )}
            </div>
            
            {/* Comprehensive Card Preview */}
            <div 
              className={selectedLayout.styles.card}
              style={{
                background: selectedTheme.effects.gradient || selectedTheme.colors.background,
                color: selectedTheme.colors.text,
                fontFamily: selectedTheme.fonts.primary,
                boxShadow: selectedTheme.effects.shadow || '0 10px 25px -3px rgba(0, 0, 0, 0.1)',
                border: selectedTheme.effects.border || 'none'
              }}
            >
              {/* For side-by-side layouts (modern), render profile and content separately */}
              {selectedLayout.id === 'modern' ? (
                <div className="flex">
                  {/* Profile Section */}
                  <div className={selectedLayout.styles.profile}>
                    <img 
                      src={cardData.profilePic}
                      alt={cardData.name}
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-white shadow-lg"
                    />
                    <h1 className="text-lg font-bold mb-1">{cardData.name}</h1>
                    <p className="text-xs opacity-90 mb-1">{cardData.title}</p>
                    <p className="text-xs opacity-75 mb-2">{cardData.company}</p>
                    {cardData.tagline && (
                      <p className="text-xs italic opacity-80">"{cardData.tagline}"</p>
                    )}
                  </div>
                  
                  {/* Content Sections */}
                  <div className="flex-1">
                    {/* Contact Details */}
                    <div className={selectedLayout.styles.sections}>
                      <h3 className="font-semibold mb-2 flex items-center text-sm">
                        <Phone className="h-3 w-3 mr-1" />
                        Contact
                      </h3>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center">
                          <Phone className="h-2 w-2 mr-1 opacity-75" />
                          <span>{cardData.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Mail className="h-2 w-2 mr-1 opacity-75" />
                          <span>{cardData.email}</span>
                        </div>
                        <div className="flex items-center">
                          <Globe className="h-2 w-2 mr-1 opacity-75" />
                          <span>{cardData.website}</span>
                        </div>
                      </div>
                    </div>

                    {/* Social Media */}
                    <div className={selectedLayout.styles.sections}>
                      <h3 className="font-semibold mb-2 flex items-center text-sm">
                        <Facebook className="h-3 w-3 mr-1" />
                        Social
                      </h3>
                      <div className="flex space-x-2">
                        <Facebook className="h-4 w-4 hover:opacity-70 cursor-pointer transition-opacity" />
                        <Instagram className="h-4 w-4 hover:opacity-70 cursor-pointer transition-opacity" />
                        <Linkedin className="h-4 w-4 hover:opacity-70 cursor-pointer transition-opacity" />
                        <Twitter className="h-4 w-4 hover:opacity-70 cursor-pointer transition-opacity" />
                      </div>
                    </div>

                    {/* About */}
                    <div className={selectedLayout.styles.sections}>
                      <h3 className="font-semibold mb-2 flex items-center text-sm">
                        <User className="h-3 w-3 mr-1" />
                        About
                      </h3>
                      <p className="text-xs opacity-90 leading-relaxed">{cardData.about}</p>
                    </div>

                    {/* Services */}
                    <div className={selectedLayout.styles.sections}>
                      <h3 className="font-semibold mb-2 flex items-center text-sm">
                        <Briefcase className="h-3 w-3 mr-1" />
                        Services
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {cardData.services.slice(0, 3).map((service: string, index: number) => (
                          <span key={index} className="bg-white bg-opacity-20 px-1 py-0.5 rounded text-xs">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* For vertical layouts, render all sections normally */
                <>
                  {/* Profile Header */}
                  <div className={selectedLayout.styles.profile}>
                    <img 
                      src={cardData.profilePic}
                      alt={cardData.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-3 border-white shadow-lg"
                    />
                    <h1 className="text-2xl font-bold mb-1">{cardData.name}</h1>
                    <p className="opacity-90 mb-1">{cardData.title}</p>
                    <p className="text-sm opacity-75 mb-2">{cardData.company}</p>
                    {cardData.tagline && (
                      <p className="text-sm italic opacity-80">"{cardData.tagline}"</p>
                    )}
                  </div>

                  {/* Contact Details */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Contact Details
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 mr-2 opacity-75" />
                        <span>{cardData.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-3 w-3 mr-2 opacity-75" />
                        <span>{cardData.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Globe className="h-3 w-3 mr-2 opacity-75" />
                        <span>{cardData.website}</span>
                      </div>
                    </div>
                  </div>

                  {/* Social Media */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Facebook className="h-4 w-4 mr-2" />
                      Social Media
                    </h3>
                    <div className="flex justify-center space-x-4">
                      <Facebook className="h-5 w-5 hover:opacity-70 cursor-pointer transition-opacity" />
                      <Instagram className="h-5 w-5 hover:opacity-70 cursor-pointer transition-opacity" />
                      <Linkedin className="h-5 w-5 hover:opacity-70 cursor-pointer transition-opacity" />
                      <Twitter className="h-5 w-5 hover:opacity-70 cursor-pointer transition-opacity" />
                    </div>
                  </div>

                  {/* About */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      About
                    </h3>
                    <p className="text-sm opacity-90 leading-relaxed">{cardData.about}</p>
                  </div>

                  {/* Services */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Services
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cardData.services.map((service: string, index: number) => (
                        <span key={index} className="bg-white bg-opacity-20 px-2 py-1 rounded-md text-xs">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Portfolio */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Image className="h-4 w-4 mr-2" />
                      Portfolio
                    </h3>
                    <div className="space-y-3">
                      {cardData.portfolio.slice(0, 2).map((item: { title: string; description: string; image: string }, index: number) => (
                        <div key={index} className="flex items-center space-x-3">
                          <img 
                            src={item.image} 
                            alt={item.title}
                            className="w-12 h-8 object-cover rounded"
                          />
                          <div>
                            <p className="text-sm font-medium">{item.title}</p>
                            <p className="text-xs opacity-75">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Appointments */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      Appointments
                    </h3>
                    <div className="space-y-2">
                      {cardData.appointments.slice(0, 3).map((slot: { day: string; time: string; available: boolean }, index: number) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span>{slot.day}</span>
                          <span className={`px-2 py-1 rounded text-xs ${
                            slot.available 
                              ? 'bg-green-500 bg-opacity-20 text-green-100' 
                              : 'bg-red-500 bg-opacity-20 text-red-100'
                          }`}>
                            {slot.available ? 'Available' : 'Booked'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Location */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      Location
                    </h3>
                    <div className="text-sm space-y-2">
                      <p>{cardData.address}</p>
                      <div className="bg-white bg-opacity-20 rounded p-2 text-center">
                        <MapPin className="h-8 w-8 mx-auto mb-1 opacity-75" />
                        <p className="text-xs opacity-75">Google Maps Preview</p>
                      </div>
                    </div>
                  </div>

                  {/* App Download */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <Smartphone className="h-4 w-4 mr-2" />
                      Download App
                    </h3>
                    <div className="text-center">
                      <p className="text-sm mb-3">{cardData.appDownload.appName}</p>
                      <p className="text-xs opacity-75 mb-3">{cardData.appDownload.description}</p>
                      <div className="flex justify-center space-x-2">
                        <div className="bg-white bg-opacity-20 px-3 py-1 rounded text-xs">Play Store</div>
                        <div className="bg-white bg-opacity-20 px-3 py-1 rounded text-xs">App Store</div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <div className={selectedLayout.styles.sections}>
                    <h3 className="font-semibold mb-3 flex items-center">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      {cardData.contactForm.title}
                    </h3>
                    <p className="text-xs opacity-75 mb-3">{cardData.contactForm.description}</p>
                    <div className="space-y-2">
                      {cardData.contactForm.fields.slice(0, 2).map((field: string, index: number) => (
                        <div key={index} className="bg-white bg-opacity-20 rounded px-2 py-1">
                          <p className="text-xs opacity-75">{field}</p>
                        </div>
                      ))}
                      <div className="bg-white bg-opacity-30 rounded px-2 py-1 text-center">
                        <p className="text-xs">Send Message</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Actions Panel */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Actions</h3>

            {/* Status */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Status</h4>
                  <p className="text-sm text-gray-600">Current submission status</p>
                </div>
                <button
                  onClick={handleStatusToggle}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    business.status === 'Completed'
                      ? 'bg-green-100 text-green-800 hover:bg-green-200'
                      : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                  }`}
                >
                  {business.status === 'Completed' ? <Check className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                  <span>{business.status}</span>
                </button>
              </div>
            </div>

            {/* Shareable Link */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Shareable Link</h4>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm"
                />
                <button
                  onClick={copyShareableLink}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Copy</span>
                </button>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">QR Code</h4>
                <button
                  onClick={() => setShowQR(!showQR)}
                  className="bg-gray-600 text-white px-3 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-1"
                >
                  <QrCode className="h-4 w-4" />
                  <span>{showQR ? 'Hide' : 'Show'}</span>
                </button>
              </div>
              {showQR && (
                <div className="flex justify-center bg-white p-4 rounded-lg">
                  <QRCode value={shareableLink} size={128} />
                </div>
              )}
            </div>

            {/* Design Details */}
            {business.customizedCard?.design && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-3">Design Customizations</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Background:</span>
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: business.customizedCard.design.colors?.background }}
                      ></div>
                      <span className="text-gray-900">{business.customizedCard.design.colors?.background}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Text Color:</span>
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: business.customizedCard.design.colors?.text }}
                      ></div>
                      <span className="text-gray-900">{business.customizedCard.design.colors?.text}</span>
                    </div>
                  </div>
                  {business.customizedCard.design.fontFamily && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Font:</span>
                      <span className="text-gray-900">{business.customizedCard.design.fontFamily}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Layout Details */}
            {business.customizedCard?.layout?.sectionOrder && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-3">Layout Customizations</h4>
                <div className="text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Section Order:</span>
                    <span className="text-gray-900">{business.customizedCard.layout.sectionOrder.length} sections</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Custom section arrangement applied
                  </div>
                </div>
              </div>
            )}

            {/* Edit Actions */}
            <div className="space-y-3">
              <button 
                onClick={handleEditCard}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Edit3 className="h-4 w-4" />
                <span>Edit Card Details</span>
              </button>

              
              {/* <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Generate & Download PDF
              </button>
              
              <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                Send via Email
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessCardPreview;