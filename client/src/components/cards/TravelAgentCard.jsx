import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Plane,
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
  Map,
  DollarSign,
  Image as ImageIcon,
  Quote,
  MapPin as LocationIcon,
//   Gallery
} from 'lucide-react';

const TravelAgentCard = ({ cardData, hiddenFields = [] }) => {
  const getFieldValue = (fieldName, fallback = 'Not provided') => {
    const value = cardData[fieldName];
    // If the value is an object, return the fallback instead of the object
    if (typeof value === 'object' && value !== null) {
      return fallback;
    }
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
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-100 border-2 border-green-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-6">
        {!isFieldHidden('profileImage') && cardData.profileImage && (
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-green-300">
            <img src={cardData.profileImage} alt="Profile" className="w-full h-full object-cover" />
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {getFieldValue('companyName', 'Company Name')}
        </h3>
        {!isFieldHidden('tagline') && (
          <p className={`text-sm ${isFieldEmpty('tagline') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('tagline', 'Tagline')}
          </p>
        )}
      </div>

      {/* About Us Section */}
      {!isFieldHidden('aboutUs') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-2 flex items-center">
            <Camera className="h-4 w-4 mr-1" />
            About Us
          </h4>
          <p className={`text-sm ${isFieldEmpty('aboutUs') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('aboutUs', 'Not provided')}
          </p>
        </div>
      )}

      {/* Certifications */}
      {!isFieldHidden('certifications') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <div className="flex items-center mb-2">
            <h4 className="text-sm font-semibold text-green-700 flex items-center border-r-2 border-green-200 pr-2">
              <Award className="h-4 w-4 mr-1" />
              Certified
            </h4>
            {!isFieldHidden('certificationsText') && cardData.certificationsText && (
              <div className="ml-2">
                <p className="text-sm text-gray-600 bg-white rounded-full py-1 px-2 border border-green-200">
                  {cardData.certificationsText}
                </p>
              </div>
            )}
          </div>

          {Array.isArray(cardData.certifications) && cardData.certifications.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {cardData.certifications.map((cert, idx) => (
                <div key={idx} className="text-sm text-gray-600 bg-white rounded-full py-1 px-2 border border-green-200">
                  {cert}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No certifications added yet</p>
          )}
        </div>
      )}

      {/* Popular Destinations */}
      {!isFieldHidden('destinations') && Array.isArray(cardData.destinations) && cardData.destinations.length > 0 && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <LocationIcon className="h-4 w-4 mr-1" />
            Popular Destinations
          </h4>
          <div className="space-y-3">
            {cardData.destinations.map((destination, idx) => (
              <div key={idx} className="bg-white rounded-lg p-3 border border-green-200">
                {destination.destinationImage && (
                  <div className="w-full h-20 mb-2 rounded overflow-hidden">
                    <img src={destination.destinationImage} alt={destination.destinationName} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{destination.destinationName}</p>
                    {destination.description && (
                      <p className="text-xs text-gray-600 mt-1">{destination.description}</p>
                    )}
                  </div>
                  {destination.price && (
                    <span className="text-sm text-green-600 font-semibold flex items-center">
                      <DollarSign className="h-3 w-3 mr-1" />
                      {destination.price}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services Section */}
      {!isFieldHidden('services') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <Star className="h-4 w-4 mr-1" />
            Services
          </h4>
          {Array.isArray(cardData.services) && cardData.services.length > 0 ? (
            <div className="space-y-2">
              {cardData.services.map((service, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-green-200">
                  {service.serviceImage && (
                    <div className="w-full h-16 mb-2 rounded overflow-hidden">
                      <img src={service.serviceImage} alt={service.serviceName} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">{service.serviceName || 'Service Name'}</span>
                      {service.price && (
                        <span className="text-sm text-green-600 font-semibold flex items-center">
                          <DollarSign className="h-3 w-3 mr-1" />
                          {service.price}
                        </span>
                      )}
                    </div>
                    {service.serviceDescription && (
                      <p className="text-xs text-gray-600">{service.serviceDescription}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No services added yet</p>
          )}
        </div>
      )}

      {/* Gallery Section */}
      {!isFieldHidden('galleryImages') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            {/* <Gallery className="h-4 w-4 mr-1" /> */}
            Gallery
          </h4>
          {Array.isArray(cardData.galleryImages) && cardData.galleryImages.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {cardData.galleryImages.map((url, idx) => (
                <div key={`${url}-${idx}`} className="w-full aspect-square overflow-hidden rounded-lg border border-green-200 bg-white">
                  <img src={url} alt={`gallery-${idx}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No gallery images added yet</p>
          )}
        </div>
      )}


      {/* Testimonials Section */}
      {!isFieldHidden('testimonials') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <Quote className="h-4 w-4 mr-1" />
            Testimonials
          </h4>
          {Array.isArray(cardData.testimonials) && cardData.testimonials.length > 0 ? (
            <div className="space-y-3">
              {cardData.testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-green-200">
                  <div className="flex items-center space-x-2 mb-2">
                    {testimonial.image && (
                      <div className="w-8 h-8 rounded-full overflow-hidden">
                        <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900">{testimonial.name || 'Customer'}</p>
                      {testimonial.rating && (
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 italic">"{testimonial.reviewText || 'Great service!'}"</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No testimonials added yet</p>
          )}
        </div>
      )}

      {/* Follow Us Section */}
      {!isFieldHidden('socialLinks') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Follow Us
          </h4>
          {cardData.socialLinks && (cardData.socialLinks.instagram || cardData.socialLinks.linkedin || cardData.socialLinks.facebook) ? (
            <div className="flex justify-center space-x-3">
              {cardData.socialLinks.instagram && (
                <a href={cardData.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800">
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {cardData.socialLinks.linkedin && (
                <a href={cardData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900">
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {cardData.socialLinks.facebook && (
                <a href={cardData.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                  <Facebook className="h-5 w-5" />
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No social links added yet</p>
          )}
        </div>
      )}

      {/* Our Clients Section */}
      {!isFieldHidden('clientLogos') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Our Clients
          </h4>
          {Array.isArray(cardData.clientLogos) && cardData.clientLogos.length > 0 ? (
            <div className="grid grid-cols-4 gap-2 items-center">
              {cardData.clientLogos.map((url, idx) => (
                <div key={`${url}-${idx}`} className="h-12 flex items-center justify-center bg-white rounded border border-green-200 p-2">
                  <img src={url} alt={`client-${idx}`} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No client logos added yet</p>
          )}
        </div>
      )}

      {/* Contact Us Section */}
      <div className="mb-6 pt-4 border-t border-green-200">
        <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
          <Phone className="h-4 w-4 mr-1" />
          Contact Us
        </h4>
        <div className="space-y-2">
          {!isFieldHidden('email') && (
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="h-4 w-4 text-green-600" />
              <span className={`${isFieldEmpty('email') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                {getFieldValue('email', 'Not provided')}
              </span>
            </div>
          )}
          
          {!isFieldHidden('phoneNumber') && (
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4 text-green-600" />
              <span className={`${isFieldEmpty('phoneNumber') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                {getFieldValue('phoneNumber', 'Not provided')}
              </span>
            </div>
          )}

          {!isFieldHidden('address') && (
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className={`${isFieldEmpty('address') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                {getFieldValue('address', 'Not provided')}
              </span>
            </div>
          )}

          {!isFieldHidden('mapEmbedLink') && cardData.mapEmbedLink && (
            <div className="mt-2">
              <ContactButton
                icon={Map}
                label="View Location"
                href={cardData.mapEmbedLink}
                isExternal={true}
              />
            </div>
          )}
        </div>
      </div>

      {/* Founder Section */}
      {!isFieldHidden('founderName') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <User className="h-4 w-4 mr-1" />
            Founder
          </h4>
          <div className="bg-white rounded-lg p-3 border border-green-200">
            {cardData.founderImage && (
              <div className="w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden">
                <img src={cardData.founderImage} alt="Founder" className="w-full h-full object-cover" />
              </div>
            )}
            <p className={`text-sm font-medium text-center ${isFieldEmpty('founderName') ? 'text-gray-400 italic' : 'text-gray-900'}`}>
              {getFieldValue('founderName', 'Not provided')}
            </p>
            {!isFieldHidden('founderDescription') && (
              <p className={`text-xs mt-1 text-center ${isFieldEmpty('founderDescription') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
                {getFieldValue('founderDescription', 'Not provided')}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Team Section */}
      {!isFieldHidden('teamMembers') && (
        <div className="mb-6 pt-4 border-t border-green-200">
          <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Team
          </h4>
          {Array.isArray(cardData.teamMembers) && cardData.teamMembers.length > 0 ? (
            <div className="space-y-2">
              {cardData.teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white rounded-lg p-2 border border-green-200 flex items-center space-x-2">
                  {member.image && (
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900">{member.name || 'Team Member'}</p>
                    <p className="text-xs text-gray-600">{member.post || 'Position'}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No team members added yet</p>
          )}
        </div>
      )}

      {/* Call to Action Section */}
      {!isFieldHidden('ctaTitle') && (
        <div className="mb-6 pt-4 border-t border-green-200 text-center">
          <h4 className="text-lg font-semibold text-green-700 mb-1">
            {getFieldValue('ctaTitle', 'Ready for Your Next Adventure?')}
          </h4>
          {!isFieldHidden('ctaSubtitle') && (
            <p className={`text-sm mb-3 ${isFieldEmpty('ctaSubtitle') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
              {getFieldValue('ctaSubtitle', 'Not provided')}
            </p>
          )}
          {Array.isArray(cardData.buttons) && cardData.buttons.length > 0 && (
            <div className="space-y-2">
              {cardData.buttons.map((button, idx) => (
                <ContactButton
                  key={idx}
                  icon={ExternalLink}
                  label={button.label}
                  href={button.link}
                  isExternal={true}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Contact Buttons */}
      <div className="flex flex-col space-y-2">
        <ContactButton
          icon={Phone}
          label="Call"
          href={`tel:${cardData.phoneNumber || cardData.phone}`}
        />
        <ContactButton
          icon={Mail}
          label="Email"
          href={`mailto:${cardData.email}`}
        />
      </div>
    </div>
  );
};

export default TravelAgentCard;
