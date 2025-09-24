import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Sparkles,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
  Star,
  Camera,
  Award,
  Users,
  Heart,
  Calendar,
  ExternalLink,
  Map
} from 'lucide-react';

const MakeupArtistCard = ({ cardData, hiddenFields = [] }) => {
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
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="bg-gradient-to-br from-pink-50 to-rose-100 border-2 border-pink-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
          <Sparkles className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {getFieldValue('companyName', 'Company Name')}
        </h3>
        {!isFieldHidden('tagline') && (
          <p className={`text-sm mb-2 ${isFieldEmpty('tagline') ? 'text-gray-400 italic' : 'text-pink-700 font-medium'}`}>
            {getFieldValue('tagline', 'Not provided')}
          </p>
        )}
      </div>

      {/* About Section */}
      {!isFieldHidden('about') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <Camera className="h-4 w-4 mr-1" />
            About Us
          </h4>
          <p className={`text-sm ${isFieldEmpty('about') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('about', 'Not provided')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {!isFieldHidden('certifications') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <Award className="h-4 w-4 mr-1" />
            Certifications
          </h4>
          <p className={`text-sm ${isFieldEmpty('certifications') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('certifications', 'Not provided')}
          </p>
        </div>
      )}

      {/* Services */}
      {!isFieldHidden('services') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <Star className="h-4 w-4 mr-1" />
            Services
          </h4>
          <p className={`text-sm ${isFieldEmpty('services') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('services', 'Not provided')}
          </p>
        </div>
      )}

      {/* Our Work Gallery */}
      {!isFieldHidden('workGallery') && Array.isArray(cardData.workGallery) && cardData.workGallery.length > 0 && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-3 flex items-center">
            <Camera className="h-4 w-4 mr-1" />
            Our Work
          </h4>
          <div className="grid grid-cols-3 gap-2">
            {cardData.workGallery.map((url, idx) => (
              <div key={`${url}-${idx}`} className="w-full aspect-square overflow-hidden rounded-lg border border-pink-200 bg-white">
                <img src={url} alt={`work-${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Team Members */}
      {!isFieldHidden('teamMembers') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Team
          </h4>
          <p className={`text-sm ${isFieldEmpty('teamMembers') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('teamMembers', 'Not provided')}
          </p>
        </div>
      )}

      {/* Testimonials */}
      {!isFieldHidden('testimonials') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <Heart className="h-4 w-4 mr-1" />
            Testimonials
          </h4>
          <p className={`text-sm ${isFieldEmpty('testimonials') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('testimonials', 'Not provided')}
          </p>
        </div>
      )}

      {/* Contact Information */}
      <div className="space-y-3 mb-6">
        {!isFieldHidden('contactEmail') && (
          <div className="flex items-center space-x-3 text-sm">
            <Mail className="h-4 w-4 text-pink-600" />
            <span className={`${isFieldEmpty('contactEmail') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('contactEmail', 'Not provided')}
            </span>
          </div>
        )}
        
        {!isFieldHidden('contactPhone') && (
          <div className="flex items-center space-x-3 text-sm">
            <Phone className="h-4 w-4 text-pink-600" />
            <span className={`${isFieldEmpty('contactPhone') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('contactPhone', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('website') && (
          <div className="flex items-center space-x-3 text-sm">
            <Globe className="h-4 w-4 text-pink-600" />
            <span className={`${isFieldEmpty('website') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('website', 'Not provided')}
            </span>
          </div>
        )}

        {!isFieldHidden('address') && (
          <div className="flex items-center space-x-3 text-sm">
            <MapPin className="h-4 w-4 text-pink-600" />
            <span className={`${isFieldEmpty('address') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
              {getFieldValue('address', 'Not provided')}
            </span>
          </div>
        )}
      </div>

      {/* Social Media Links */}
      <div className="flex justify-center space-x-3 mb-6">
        {!isFieldHidden('socialLinks') && cardData.socialLinks && cardData.socialLinks !== 'Not provided' && (
          <a href={cardData.socialLinks} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800">
            <Instagram className="h-5 w-5" />
          </a>
        )}
        {!isFieldHidden('facebook') && cardData.facebook && cardData.facebook !== 'Not provided' && (
          <a href={cardData.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
            <Facebook className="h-5 w-5" />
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

      {/* Our Clients */}
      {!isFieldHidden('clients') && Array.isArray(cardData.clients) && cardData.clients.length > 0 && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Our Clients
          </h4>
          <div className="grid grid-cols-4 gap-2 items-center">
            {cardData.clients.map((url, idx) => (
              <div key={`${url}-${idx}`} className="h-12 flex items-center justify-center bg-white rounded border border-pink-200 p-2">
                <img src={url} alt={`client-${idx}`} className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Founder Section */}
      {!isFieldHidden('founderName') && (
        <div className="mb-6 pt-4 border-t border-pink-200">
          <h4 className="text-sm font-semibold text-pink-700 mb-2 flex items-center">
            <User className="h-4 w-4 mr-1" />
            Founder
          </h4>
          <p className={`text-sm font-medium ${isFieldEmpty('founderName') ? 'text-gray-400 italic' : 'text-gray-900'}`}>
            {getFieldValue('founderName', 'Not provided')}
          </p>
          {!isFieldHidden('founderMessage') && (
            <p className={`text-sm mt-1 ${isFieldEmpty('founderMessage') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
              "{getFieldValue('founderMessage', 'Not provided')}"
            </p>
          )}
        </div>
      )}

      {/* CTA Section */}
      {!isFieldHidden('ctaHeading') && (
        <div className="mb-6 pt-4 border-t border-pink-200 text-center">
          <h4 className="text-lg font-semibold text-pink-700 mb-2">
            {getFieldValue('ctaHeading', 'Ready to Transform?')}
          </h4>
          <ContactButton
            icon={Calendar}
            label={getFieldValue('ctaButtonText', 'Book Appointment')}
            href={`tel:${cardData.contactPhone || cardData.phone}`}
          />
        </div>
      )}

      {/* Contact Buttons */}
      <div className="flex flex-col space-y-2">
        <ContactButton
          icon={Phone}
          label="Call"
          href={`tel:${cardData.contactPhone || cardData.phone}`}
        />
        <ContactButton
          icon={Mail}
          label="Email"
          href={`mailto:${cardData.contactEmail || cardData.email}`}
        />
        <ContactButton
          icon={Globe}
          label="Website"
          href={cardData.website}
          isExternal={true}
        />
        {!isFieldHidden('locationMap') && cardData.locationMap && cardData.locationMap !== 'Not provided' && (
          <ContactButton
            icon={Map}
            label="Get Directions"
            href={cardData.locationMap}
            isExternal={true}
          />
        )}
      </div>
    </div>
  );
};

export default MakeupArtistCard;
