import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Eye, EyeOff, ToggleLeft, ToggleRight, CheckCircle, AlertCircle } from 'lucide-react';
import { getCategories } from '../api/categories';
import { createCard, updateCard } from '../api/cards';
import { getInquiryById } from '../api/inquiries';
import { authenticatedFetch } from '../api/auth';
import { useToast } from '../contexts/ToastContext';
import CardRenderer from './CardRenderer';
import MediaManager from './MediaManager';
import CustomisedCardBuilder from './CustomisedCardBuilder';

const CardGenerator = ({ inquiryId, onBack, onCardGenerated }) => {
  const [inquiry, setInquiry] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cardData, setCardData] = useState({});
  const [hiddenFields, setHiddenFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaTargetField, setMediaTargetField] = useState(null);
  const [isCustomisedCardEnabled, setIsCustomisedCardEnabled] = useState(false);
  const [customisations, setCustomisations] = useState({});
  const { success: showSuccess, error: showError } = useToast();

  // Toggle customised card builder and ensure a category exists to allow saving
  const handleToggleCustomised = () => {
    setIsCustomisedCardEnabled(prev => {
      const next = !prev;
      if (next && !selectedCategory && categories && categories.length > 0) {
        setSelectedCategory(categories[0].categoryId);
      }
      return next;
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch inquiry data
        const inquiryData = await getInquiryById(inquiryId);
        setInquiry(inquiryData);
        
        // Pre-populate card data with inquiry data
        let initialCardData = {
          name: inquiryData.name || '',
          email: inquiryData.email || '',
          phone: inquiryData.phone || '',
          message: inquiryData.message || '',
          businessType: inquiryData.businessType || ''
        };

        // If card is already generated (has cardId), load the existing card data
        if (inquiryData.cardId && inquiryData.generatedCard && inquiryData.generatedCard.data) {
          console.log('Loading existing card data for cardId:', inquiryData.cardId);
          console.log('Loading from generatedCard:', inquiryData.generatedCard.data);
          initialCardData = {
            ...initialCardData,
            ...inquiryData.generatedCard.data
          };
        }

        setCardData(initialCardData);
        
        // Set default category based on business type or existing card data
        let defaultCategory = '';
        
        // If card is already generated (has cardId), use the existing category
        if (inquiryData.cardId && inquiryData.generatedCard && inquiryData.generatedCard.categoryId) {
          defaultCategory = inquiryData.generatedCard.categoryId;
          console.log('Using existing category:', defaultCategory);
        } else {
          // Otherwise, determine category from business type
          const businessTypeMap = {
            'Business': 'business',
            'Doctor': 'doctor',
            'Lawyer': 'lawyer',
            'Artist': 'artist',
            'Makeup Artist': 'makeup-artist',
            'makeup-artist': 'makeup-artist' // Handle both formats
          };
          
          defaultCategory = businessTypeMap[inquiryData.businessType];
          
          // If not found, try direct category ID mapping
          if (!defaultCategory) {
            const directMapping = {
              'business': 'business',
              'doctor': 'doctor',
              'lawyer': 'lawyer',
              'artist': 'artist',
              'makeup-artist': 'makeup-artist'
            };
            defaultCategory = directMapping[inquiryData.businessType];
          }
        }
        
        if (defaultCategory) {
          setSelectedCategory(defaultCategory);
        }

        // Load hidden fields if card is already generated (has cardId)
        if (inquiryData.cardId && inquiryData.generatedCard && inquiryData.generatedCard.hiddenFields) {
          console.log('Loading existing hidden fields:', inquiryData.generatedCard.hiddenFields);
          setHiddenFields(inquiryData.generatedCard.hiddenFields);
        }

        // Load customisations if card is already generated (has cardId)
        if (inquiryData.cardId && inquiryData.generatedCard && inquiryData.generatedCard.customisations) {
          console.log('Loading existing customisations:', inquiryData.generatedCard.customisations);
          setCustomisations(inquiryData.generatedCard.customisations);
          setIsCustomisedCardEnabled(true);
        }
        
        // Fetch categories
        const categoriesResponse = await getCategories();
        const categoriesData = categoriesResponse.data || categoriesResponse;
        setCategories(categoriesData);
        
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data');
        showError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    if (inquiryId) {
      fetchData();
    }
  }, [inquiryId]);

  // Toast functions are now available from context

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setCardData({});
    setHiddenFields([]);
  };

  const handleFieldChange = (fieldName, value) => {
    setCardData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const toggleFieldVisibility = (fieldName) => {
    setHiddenFields(prev => {
      if (prev.includes(fieldName)) {
        return prev.filter(f => f !== fieldName);
      } else {
        return [...prev, fieldName];
      }
    });
  };

  const openMediaForField = (fieldName) => {
    setMediaTargetField(fieldName);
    setMediaOpen(true);
  };

  const handleMediaSelect = (media) => {
    if (!mediaTargetField) return;
    
    // Handle customised card media selections
    if (mediaTargetField.startsWith('custom_')) {
      const fieldParts = mediaTargetField.split('_');
      const type = fieldParts[1];
      const sectionId = fieldParts[2];

      setCustomisations(prev => {
        const newCustomisations = { ...prev };
        
        if (type === 'cover') {
          newCustomisations.coverImage = media.url;
          // also mirror into structured customCardData for renderer
          setCardData(prevData => ({
            ...(prevData || {}),
            customCardData: {
              ...(prevData?.customCardData || {}),
              coverImage: media.url
            }
          }));
        } else if (type === 'background') {
          newCustomisations.backgroundImage = media.url;
          setCardData(prevData => ({
            ...(prevData || {}),
            customCardData: {
              ...(prevData?.customCardData || {}),
              theme: {
                ...(prevData?.customCardData?.theme || {}),
                backgroundImage: media.url
              }
            }
          }));
        } else if (type === 'profile') {
          setCardData(prevData => ({
            ...(prevData || {}),
            customCardData: {
              ...(prevData?.customCardData || {}),
              profileImage: media.url
            }
          }));
        } else if (type === 'affiliation') {
          setCardData(prevData => ({
            ...(prevData || {}),
            customCardData: {
              ...(prevData?.customCardData || {}),
              affiliation: {
                ...(prevData?.customCardData?.affiliation || {}),
                image: media.url
              }
            }
          }));
        } else if (type === 'icon' && sectionId) {
          newCustomisations.sectionIcons = {
            ...prev.sectionIcons,
            [sectionId]: media.url
          };
        }
        
        return newCustomisations;
      });
    } else {
      // Handle regular card field media selections
      // If target is multi-image array (workGallery, clients), push into array
      if (['workGallery', 'clients'].includes(mediaTargetField)) {
        setCardData(prev => {
          const arr = Array.isArray(prev[mediaTargetField]) ? prev[mediaTargetField].slice() : [];
          if (!arr.includes(media.url)) arr.push(media.url);
          return { ...prev, [mediaTargetField]: arr };
        });
      } else {
        setCardData(prev => ({ ...prev, [mediaTargetField]: media.url }));
      }
    }
    
    setMediaOpen(false);
    setMediaTargetField(null);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      // Validate required selections
      if (!selectedCategory) {
        setError('Please select a category');
        showError('Please select a category');
        return;
      }
      
      const category = categories.find(cat => cat.categoryId === selectedCategory);
      if (!category || !category.templates || category.templates.length === 0) {
        setError('No template found for selected category');
        showError('No template found for selected category');
        return;
      }
      
      const template = category.templates[0]; // Use first template
      
      const cardPayload = {
        clientId: inquiryId,
        categoryId: selectedCategory,
        templateId: template.templateId,
        data: cardData,
        hiddenFields,
        customizations: isCustomisedCardEnabled ? customisations : {}
      };
      
      const isFirstCard = !inquiry?.cardId;
      let effectiveCardId = inquiry?.cardId || null;
      let cardResponse = null;

      if (isFirstCard) {
        console.log('Creating card with payload:', cardPayload);
        cardResponse = await createCard(cardPayload);
        effectiveCardId = cardResponse?.card?._id || cardResponse?._id;
      } else {
        console.log('Updating existing card', inquiry.cardId, 'with payload:', cardPayload);
        cardResponse = await updateCard(inquiry.cardId, cardPayload);
      }
      
      // Update inquiry: set cardId only on first creation; always refresh generatedCard cache
      try {
        const inquiryUpdateBody = {
          generatedCard: {
            data: cardData,
            hiddenFields: hiddenFields,
            categoryId: selectedCategory,
            templateId: template.templateId,
            customisations: isCustomisedCardEnabled ? customisations : {}
          }
        };
        if (isFirstCard && effectiveCardId) {
          inquiryUpdateBody.cardId = effectiveCardId;
          inquiryUpdateBody.cardGenerated = true;
        }

        const updateResponse = await authenticatedFetch(`/inquiries/${inquiryId}`, {
          method: 'PUT',
          body: JSON.stringify(inquiryUpdateBody)
        });
        
        if (!updateResponse || updateResponse.success === false) {
          console.warn('Failed to update inquiry status');
        } else {
          console.log('Inquiry updated with card reference/cache', updateResponse);
          // Update local inquiry state to reflect new cardId on first creation
          if (isFirstCard && effectiveCardId) {
            setInquiry(prev => prev ? { ...prev, cardId: effectiveCardId } : prev);
          }
        }
      } catch (updateErr) {
        console.warn('Error updating inquiry status:', updateErr);
      }
      
      if (onCardGenerated) {
        onCardGenerated(cardResponse);
      }
      
      showSuccess(isFirstCard ? 'Card generated successfully!' : 'Card updated successfully!');
      
    } catch (err) {
      console.error('Error creating/updating card:', err);
      const errorMessage = err.message || 'Failed to save card';
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  const getCurrentCategory = () => {
    return categories.find(cat => cat.categoryId === selectedCategory);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (error && !inquiry) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (!inquiry) {
    return (
      <div className="p-6">
        <div className="text-gray-500">Inquiry not found</div>
      </div>
    );
  }

  const currentCategory = getCurrentCategory();
  const template = currentCategory?.templates?.[0];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Generate Card</h1>
            <p className="text-gray-600">Create a business card for {inquiry.name}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            disabled={!selectedCategory || saving}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Card'}</span>
          </button>
        </div>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded flex items-center space-x-2">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="space-y-6">
          {/* Category Selection (hidden when customised builder is ON) */}
          {!isCustomisedCardEnabled && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Selection</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.categoryName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          )}

          {/* Customised Card Builder Toggle */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Customization</h3>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-gray-900">Enable Customised Card</h4>
                <p className="text-sm text-gray-500">Use advanced customization options for layout, colors, and media</p>
              </div>
              <button
                type="button"
                onClick={handleToggleCustomised}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isCustomisedCardEnabled ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isCustomisedCardEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Card Fields (hidden when customised builder is ON) */}
          {template && !isCustomisedCardEnabled && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Fields</h3>
              
              <div className="space-y-4">
                {template.fields.map(field => (
                  <div key={field.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-sm font-medium text-gray-700">
                        {field.label}
                      </label>
                      <button
                        type="button"
                        onClick={() => toggleFieldVisibility(field.name)}
                        className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700"
                      >
                        {hiddenFields.includes(field.name) ? (
                          <>
                            <EyeOff className="h-4 w-4" />
                            <span>Hidden</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4" />
                            <span>Visible</span>
                          </>
                        )}
                      </button>
                    </div>
                    
                    {field.type === 'textarea' ? (
                      <textarea
                        value={cardData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={cardData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    )}

                    {(field.type === 'image' || field.name.toLowerCase().includes('icon') || field.name.toLowerCase().includes('image') || field.name.toLowerCase().includes('banner') || field.name.toLowerCase().includes('logo')) && (
                      <div className="pt-2">
                        <button type="button" onClick={() => openMediaForField(field.name)} className="px-3 py-1 text-sm bg-purple-600 text-white rounded">Select from Library</button>
                        {Array.isArray(cardData[field.name]) ? (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {cardData[field.name].map((url, idx) => (
                              <div key={`${url}-${idx}`} className="relative">
                                <img src={url} alt="selected" className="h-16 w-16 object-cover rounded border" />
                                <button type="button" className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full h-6 w-6 text-xs"
                                  onClick={() => setCardData(prev => ({ ...prev, [field.name]: prev[field.name].filter((u, i) => i !== idx) }))}>×</button>
                              </div>
                            ))}
                          </div>
                        ) : cardData[field.name] ? (
                          <div className="mt-2">
                            <img src={cardData[field.name]} alt="selected" className="h-16 w-16 object-contain rounded border" />
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customised Card Builder */}
          {isCustomisedCardEnabled && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <CustomisedCardBuilder
                cardData={cardData}
                onCardDataChange={setCardData}
                onCustomizationChange={setCustomisations}
                customizations={customisations}
                mediaOpen={mediaOpen}
                setMediaOpen={setMediaOpen}
                setMediaTargetField={setMediaTargetField}
              />
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h3>
          
          {template && currentCategory ? (
            <div className="space-y-4">
              {/* Card Preview */}
              <div className="flex justify-center">
                <CardRenderer
                  cardData={cardData}
                  category={currentCategory}
                  template={template}
                  hiddenFields={hiddenFields}
                  customisations={isCustomisedCardEnabled ? customisations : {}}
                />
              </div>
              
              {/* Preview Info */}
              <div className="text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                <p><strong>Category:</strong> {currentCategory.categoryName}</p>
                <p><strong>Template:</strong> {template.name}</p>
                <p><strong>Hidden fields:</strong> {hiddenFields.length > 0 ? hiddenFields.join(', ') : 'None'}</p>
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">
              Select a category to see live preview
            </div>
          )}
        </div>
      </div>
      <MediaManager isOpen={mediaOpen} onClose={() => setMediaOpen(false)} onSelect={handleMediaSelect} defaultTab="image" />
    </div>
  );
};

export default CardGenerator;
