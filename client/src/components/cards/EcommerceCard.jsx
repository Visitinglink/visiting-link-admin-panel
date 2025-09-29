import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  ShoppingBag,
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
  Package,
  Tag,
  ShoppingCart
} from 'lucide-react';

const EcommerceCard = ({ cardData, hiddenFields = [] }) => {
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
        className="flex items-center justify-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </a>
    );
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-violet-100 border-2 border-purple-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-6">
        {!isFieldHidden('logo') && cardData.logo && (
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-purple-300 bg-white flex items-center justify-center">
            <img src={cardData.logo} alt="Logo" className="w-full h-full object-contain" />
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          {getFieldValue('storeName', 'Store Name')}
        </h3>
        {!isFieldHidden('tagline') && (
          <p className={`text-sm ${isFieldEmpty('tagline') ? 'text-gray-400 italic' : 'text-gray-600'}`}>
            {getFieldValue('tagline', 'Tagline')}
          </p>
        )}
      </div>

      {/* About Us Section */}
      {!isFieldHidden('aboutUs') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-2 flex items-center">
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
        <div className="mb-6 pt-4 border-t border-purple-200">
          <div className="flex items-center mb-2">
            <h4 className="text-sm font-semibold text-purple-700 flex items-center border-r-2 border-purple-200 pr-2">
              <Award className="h-4 w-4 mr-1" />
              Certified
            </h4>
            {!isFieldHidden('certificationsText') && cardData.certificationsText && (
              <div className="ml-2">
                <p className="text-sm text-gray-600 bg-white rounded-full py-1 px-2 border border-purple-200">
                  {cardData.certificationsText}
                </p>
              </div>
            )}
          </div>

          {Array.isArray(cardData.certifications) && cardData.certifications.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {cardData.certifications.map((cert, idx) => (
                <div key={idx} className="text-sm text-gray-600 bg-white rounded-full py-1 px-2 border border-purple-200">
                  {cert}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No certifications added yet</p>
          )}
        </div>
      )}

      {/* Shopping Categories */}
      {!isFieldHidden('categories') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <Package className="h-4 w-4 mr-1" />
            Shopping Categories
          </h4>
          {Array.isArray(cardData.categories) && cardData.categories.length > 0 ? (
            <div className="space-y-2">
              {cardData.categories.map((category, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-purple-200">
                  {category.categoryImage && (
                    <div className="w-full h-16 mb-2 rounded overflow-hidden">
                      <img src={category.categoryImage} alt={category.categoryName} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <p className="text-sm font-medium text-gray-900 text-center">{category.categoryName || 'Category Name'}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No categories added yet</p>
          )}
        </div>
      )}

      {/* Featured Products */}
      {!isFieldHidden('products') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <ShoppingCart className="h-4 w-4 mr-1" />
            Featured Products
          </h4>
          {Array.isArray(cardData.products) && cardData.products.length > 0 ? (
            <div className="space-y-2">
              {cardData.products.map((product, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-purple-200">
                  {product.productImage && (
                    <div className="w-full h-16 mb-2 rounded overflow-hidden">
                      <img src={product.productImage} alt={product.productName} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-900">{product.productName || 'Product Name'}</span>
                    {product.price && (
                      <span className="text-sm text-purple-600 font-semibold flex items-center">
                        <DollarSign className="h-3 w-3 mr-1" />
                        {product.price}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No products added yet</p>
          )}
        </div>
      )}

      {/* Special Offers/Deals Section */}
      {!isFieldHidden('specialOffers') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <Tag className="h-4 w-4 mr-1" />
            Special Offers
          </h4>
          {Array.isArray(cardData.specialOffers) && cardData.specialOffers.length > 0 ? (
            <div className="space-y-2">
              {cardData.specialOffers.map((offer, idx) => (
                <div key={idx} className="bg-gradient-to-r from-purple-100 to-violet-100 rounded-lg p-3 border border-purple-200">
                  <p className="text-sm text-gray-900 mb-2">{offer.offerText || 'Special Offer'}</p>
                  {offer.ctaButton && (
                    <ContactButton
                      icon={ExternalLink}
                      label={offer.ctaButton.label}
                      href={offer.ctaButton.url}
                      isExternal={true}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">No special offers added yet</p>
          )}
        </div>
      )}


      {/* Testimonials Section */}
      {!isFieldHidden('testimonials') && (
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <Quote className="h-4 w-4 mr-1" />
            Testimonials
          </h4>
          {Array.isArray(cardData.testimonials) && cardData.testimonials.length > 0 ? (
            <div className="space-y-3">
              {cardData.testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 border border-purple-200">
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
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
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

      {/* Contact Us Section */}
      <div className="mb-6 pt-4 border-t border-purple-200">
        <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
          <Phone className="h-4 w-4 mr-1" />
          Contact Us
        </h4>
        <div className="space-y-2">
          {!isFieldHidden('email') && (
            <div className="flex items-center space-x-2 text-sm">
              <Mail className="h-4 w-4 text-purple-600" />
              <span className={`${isFieldEmpty('email') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                {getFieldValue('email', 'Not provided')}
              </span>
            </div>
          )}
          
          {!isFieldHidden('phoneNumber') && (
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4 text-purple-600" />
              <span className={`${isFieldEmpty('phoneNumber') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                {getFieldValue('phoneNumber', 'Not provided')}
              </span>
            </div>
          )}

          {!isFieldHidden('website') && (
            <div className="flex items-center space-x-2 text-sm">
              <Globe className="h-4 w-4 text-purple-600" />
              <span className={`${isFieldEmpty('website') ? 'text-gray-400 italic' : 'text-gray-700'}`}>
                <a href={`${getFieldValue('website', 'Not provided')}`} className="hover:text-purple-600 duration-300 hover:underline">{getFieldValue('website', 'Not provided')}</a>
              </span>
            </div>
          )}

          {!isFieldHidden('address') && (
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="h-4 w-4 text-purple-600" />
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
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <User className="h-4 w-4 mr-1" />
            Founder
          </h4>
          <div className="bg-white rounded-lg p-3 border border-purple-200">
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
        <div className="mb-6 pt-4 border-t border-purple-200">
          <h4 className="text-sm font-semibold text-purple-700 mb-3 flex items-center">
            <Users className="h-4 w-4 mr-1" />
            Team
          </h4>
          {Array.isArray(cardData.teamMembers) && cardData.teamMembers.length > 0 ? (
            <div className="space-y-2">
              {cardData.teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white rounded-lg p-2 border border-purple-200 flex items-center space-x-2">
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
        <div className="mb-6 pt-4 border-t border-purple-200 text-center">
          <h4 className="text-lg font-semibold text-purple-700 mb-1">
            {getFieldValue('ctaTitle', 'Shop With Us Today!')}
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

export default EcommerceCard;
