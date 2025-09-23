import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Briefcase,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Star,
  Calendar,
  Clock,
  Award,
  ExternalLink,
  Download,
  Map
} from 'lucide-react';

const BusinessCard = ({ cardData, hiddenFields = [] }) => {
  const getFieldValue = (fieldName, fallback = 'Not provided') => {
    const value = cardData[fieldName];
    return (!value || value === '') ? fallback : value;
  };

  const isFieldHidden = (fieldName) => hiddenFields.includes(fieldName);
  const isFieldEmpty = (fieldName) => !cardData[fieldName] || cardData[fieldName] === '';

  const ContactButton = ({ icon: Icon, label, href, isExternal = false }) => {
    if (!href || href === 'Not provided' || href === '') return null;
    
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : '_self'}
        rel={isExternal ? 'noopener noreferrer' : ''}
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Briefcase className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {getFieldValue('name', 'Name')}
        </h3>
        {!isFieldHidden('title') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('title') ? 'text-gray-400 italic' : 'text-blue-700 font-medium'}`}>
            {getFieldValue('title', 'Not provided')}
          </p>
        )}
        {!isFieldHidden('company') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('company') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
            {getFieldValue('company', 'Not provided')}
          </p>
        )}
      </div>

      {/* About Section */}
      {!isFieldHidden('about') && (
        <div className="mb-6 pt-4 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-700 mb-2 flex items-center">
            <User className="h-4 w-4 mr-1" />
            About
          </h4>
          <p className={`text-sm ${isFieldEmpty('about') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('about', 'Not provided')}
          </p>
        </div>
      )}

      {/* Services */}
      {!isFieldHidden('services') && (
        <div className="mb-6 pt-4 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-700 mb-2 flex items-center">
            <Star className="h-4 w-4 mr-1" />
            Services
          </h4>
          <p className={`text-sm ${isFieldEmpty('services') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('services', 'Not provided')}
          </p>
        </div>
      )}

      {/* Portfolio */}
      {!isFieldHidden('portfolio') && (
        <div className="mb-6 pt-4 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-700 mb-2 flex items-center">
            <Award className="h-4 w-4 mr-1" />
            Portfolio
          </h4>
          <p className={`text-sm ${isFieldEmpty('portfolio') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('portfolio', 'Not provided')}
          </p>
        </div>
      )}

      {/* Testimonials */}
      {!isFieldHidden('testimonials') && (
        <div className="mb-6 pt-4 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-700 mb-2 flex items-center">
            <Star className="h-4 w-4 mr-1" />
            Client Testimonials
          </h4>
          <p className={`text-sm ${isFieldEmpty('testimonials') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('testimonials', 'Not provided')}
          </p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {!isFieldHidden('eventsCompleted') && (
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-bold text-blue-700">
              {getFieldValue('eventsCompleted', '0')}
            </div>
            <div className="text-xs text-blue-600">Events Completed</div>
          </div>
        )}
        {!isFieldHidden('established') && (
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-lg font-bold text-blue-700">
              {getFieldValue('established', 'N/A')}
            </div>
            <div className="text-xs text-blue-600">Established</div>
          </div>
        )}
      </div>

      {/* Office Hours */}
      {!isFieldHidden('officeHours') && (
        <div className="mb-6 pt-4 border-t border-blue-200">
          <h4 className="text-sm font-semibold text-blue-700 mb-2 flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            Office Hours
          </h4>
          <p className={`text-sm ${isFieldEmpty('officeHours') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('officeHours', 'Not provided')}
          </p>
        </div>
      )}

      {/* Contact Information */}
      <div className="space-y-3 mb-6">
        {!isFieldHidden('email') && (
          <div className="flex items-center space-x-3 text-sm">
            <Mail className="h-4 w-4 text-blue-600" />
            <span className={`${isFieldEmpty('email') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('email', 'Not provided')}
            </span>
          </div>
        )}
        
        {!isFieldHidden('phone') && (
          <div className="flex items-center space-x-3 text-sm">
            <Phone className="h-4 w-4 text-blue-600" />
            <span className={`${isFieldEmpty('phone') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('phone', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('website') && (
          <div className="flex items-center space-x-3 text-sm">
            <Globe className="h-4 w-4 text-blue-600" />
            <span className={`${isFieldEmpty('website') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('website', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('address') && (
          <div className="flex items-center space-x-3 text-sm">
            <MapPin className="h-4 w-4 text-blue-600" />
            <span className={`${isFieldEmpty('address') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('address', 'Not provided')}
            </span>
          </div>
        )}
      </div>

      {/* Social Media Links */}
      <div className="flex justify-center space-x-3 mb-6">
        {!isFieldHidden('facebook') && cardData.facebook && cardData.facebook !== 'Not provided' && (
          <a href={cardData.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            <Facebook className="h-5 w-5" />
          </a>
        )}
        {!isFieldHidden('instagram') && cardData.instagram && cardData.instagram !== 'Not provided' && (
          <a href={cardData.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800">
            <Instagram className="h-5 w-5" />
          </a>
        )}
        {!isFieldHidden('linkedin') && cardData.linkedin && cardData.linkedin !== 'Not provided' && (
          <a href={cardData.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900">
            <Linkedin className="h-5 w-5" />
          </a>
        )}
        {!isFieldHidden('whatsapp') && cardData.whatsapp && cardData.whatsapp !== 'Not provided' && (
          <a href={`https://wa.me/${cardData.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-800">
            <MessageCircle className="h-5 w-5" />
          </a>
        )}
      </div>

      {/* Contact Message */}
      {!isFieldHidden('contactMessage') && (
        <div className="mb-6 pt-4 border-t border-blue-200 text-center">
          <p className={`text-sm ${isFieldEmpty('contactMessage') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('contactMessage', 'Not provided')}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col space-y-2">
        <ContactButton
          icon={Phone}
          label="Call"
          href={`tel:${cardData.phone}`}
        />
        <ContactButton
          icon={Mail}
          label="Email"
          href={`mailto:${cardData.email}`}
        />
        <ContactButton
          icon={Globe}
          label="Website"
          href={cardData.website}
          isExternal={true}
        />
        {!isFieldHidden('consultation') && cardData.consultation && cardData.consultation !== 'Not provided' && (
          <ContactButton
            icon={Calendar}
            label="Schedule Consultation"
            href={cardData.consultation}
            isExternal={true}
          />
        )}
        {!isFieldHidden('appStore') && cardData.appStore && cardData.appStore !== 'Not provided' && (
          <ContactButton
            icon={Download}
            label="Download App (iOS)"
            href={cardData.appStore}
            isExternal={true}
          />
        )}
        {!isFieldHidden('playStore') && cardData.playStore && cardData.playStore !== 'Not provided' && (
          <ContactButton
            icon={Download}
            label="Download App (Android)"
            href={cardData.playStore}
            isExternal={true}
          />
        )}
        {!isFieldHidden('location') && cardData.location && cardData.location !== 'Not provided' && (
          <ContactButton
            icon={Map}
            label="Get Directions"
            href={cardData.location}
            isExternal={true}
          />
        )}
      </div>
    </div>
  );
};

export default BusinessCard;
