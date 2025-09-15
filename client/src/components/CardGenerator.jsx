import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Eye, EyeOff, ToggleLeft, ToggleRight, CheckCircle, AlertCircle } from 'lucide-react';
import { getCategories } from '../api/categories';
import { createCard } from '../api/cards';
import { getInquiryById } from '../api/inquiries';
import { useToast } from '../contexts/ToastContext';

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
  const { success: showSuccess, error: showError } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch inquiry data
        const inquiryData = await getInquiryById(inquiryId);
        setInquiry(inquiryData);
        
        // Pre-populate card data with inquiry data
        setCardData({
          name: inquiryData.name || '',
          email: inquiryData.email || '',
          phone: inquiryData.phone || '',
          message: inquiryData.message || '',
          businessType: inquiryData.businessType || ''
        });
        
        // Set default category based on business type
        const businessTypeMap = {
          'Business': 'business',
          'Doctor': 'doctor',
          'Lawyer': 'lawyer',
          'Artist': 'artist',
          'Freelancer': 'freelancer'
        };
        
        const defaultCategory = businessTypeMap[inquiryData.businessType];
        if (defaultCategory) {
          setSelectedCategory(defaultCategory);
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
        customizations: {}
      };
      
      console.log('Creating card with payload:', cardPayload);
      const newCard = await createCard(cardPayload);
      
      // Mark inquiry as cardGenerated
      try {
        const updateResponse = await fetch(`/api/inquiries/${inquiryId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({ cardGenerated: true })
        });
        
        if (!updateResponse.ok) {
          console.warn('Failed to update inquiry status');
        }
      } catch (updateErr) {
        console.warn('Error updating inquiry status:', updateErr);
      }
      
      if (onCardGenerated) {
        onCardGenerated(newCard);
      }
      
      showSuccess('Card generated successfully!');
      
    } catch (err) {
      console.error('Error creating card:', err);
      const errorMessage = err.message || 'Failed to create card';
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
          {/* Category Selection */}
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

          {/* Card Fields */}
          {template && (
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
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
          
          {template ? (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900">{cardData.name || 'Name'}</h4>
                <p className="text-sm text-gray-600">{cardData.title || 'Title'}</p>
                <p className="text-sm text-gray-600">{cardData.company || 'Company'}</p>
                
                {!hiddenFields.includes('email') && (
                  <p className="text-sm text-gray-600">{cardData.email || 'Email'}</p>
                )}
                {!hiddenFields.includes('phone') && (
                  <p className="text-sm text-gray-600">{cardData.phone || 'Phone'}</p>
                )}
                {!hiddenFields.includes('website') && (
                  <p className="text-sm text-gray-600">{cardData.website || 'Website'}</p>
                )}
                
                {cardData.about && !hiddenFields.includes('about') && (
                  <p className="text-sm text-gray-600 mt-2">{cardData.about}</p>
                )}
              </div>
              
              <div className="text-sm text-gray-500">
                <p>Hidden fields: {hiddenFields.length > 0 ? hiddenFields.join(', ') : 'None'}</p>
                <p>Category: {currentCategory?.categoryName}</p>
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center py-8">
              Select a category to see preview
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardGenerator;
