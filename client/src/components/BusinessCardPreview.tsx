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
import { CARD_TEMPLATES, DEFAULT_TEMPLATE } from '../types/cardTemplates';
import CardSelector from './CardSelector';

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

  // Determine template
  const selectedTemplate = business.customizedCard?.layout?.cardLayout 
    ? CARD_TEMPLATES.find(t => t.id === business.customizedCard?.layout?.cardLayout) || DEFAULT_TEMPLATE
    : DEFAULT_TEMPLATE;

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
            
            {/* Card Preview using CardSelector */}
            <CardSelector 
              templateId={selectedTemplate.id}
              data={cardData}
              template={selectedTemplate}
            />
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