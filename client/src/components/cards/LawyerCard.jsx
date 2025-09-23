import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Scale,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle
} from 'lucide-react';

const LawyerCard = ({ cardData, hiddenFields = [] }) => {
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
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Scale className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {getFieldValue('name', 'Name')}
        </h3>
        {!isFieldHidden('specialization') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('specialization') ? 'text-gray-400 italic' : 'text-purple-700 font-medium'}`}>
            {getFieldValue('specialization', 'Not provided')}
          </p>
        )}
        {!isFieldHidden('chamber') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('chamber') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
            {getFieldValue('chamber', 'Not provided')}
          </p>
        )}
        {!isFieldHidden('experience') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('experience') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('experience', 'Not provided')}
          </p>
        )}
      </div>

      {/* Contact Information */}
      <div className="space-y-3 mb-6">
        {!isFieldHidden('email') && (
          <div className="flex items-center space-x-3 text-sm">
            <Mail className="h-4 w-4 text-purple-600" />
            <span className={`${isFieldEmpty('email') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('email', 'Not provided')}
            </span>
          </div>
        )}
        
        {!isFieldHidden('phone') && (
          <div className="flex items-center space-x-3 text-sm">
            <Phone className="h-4 w-4 text-purple-600" />
            <span className={`${isFieldEmpty('phone') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('phone', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('website') && (
          <div className="flex items-center space-x-3 text-sm">
            <Globe className="h-4 w-4 text-purple-600" />
            <span className={`${isFieldEmpty('website') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('website', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('address') && (
          <div className="flex items-center space-x-3 text-sm">
            <MapPin className="h-4 w-4 text-purple-600" />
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

      {/* About Section */}
      {!isFieldHidden('about') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <p className={`text-sm text-center ${isFieldEmpty('about') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('about', 'Not provided')}
          </p>
        </div>
      )}

      {/* Contact Buttons */}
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
      </div>
    </div>
  );
};

export default LawyerCard;
