import React, { useState, useEffect } from 'react';
import { createCard, updateCard } from '../api/cards';
import { getAuthData, clearAuthData } from '../api/auth';
import { 
  Save, 
  Eye, 
  Type, 
  Move,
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
  MessageSquare,
  GripVertical,
  Sparkles,
  Clock,
  Truck,
  Star,
  Award,
  GraduationCap,
  Shield
} from 'lucide-react';
import { CARD_TEMPLATES, DEFAULT_TEMPLATE, CardTemplate } from '../types/cardTemplates';
import CardSelector from './CardSelector';

interface CardSection {
  id: string;
  name: string;
  enabled: boolean;
  icon: React.ComponentType<{ className?: string }>;
  order: number;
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
    sectionStates?: Record<string, boolean>;
    cardLayout?: string;
  };
}

interface CardGeneratorProps {
  initialData?: CardData;
  submissionId?: string; // Link to original submission
  customizedCardId?: string; // ID of existing customized card (for updates)
}

const CardGenerator: React.FC<CardGeneratorProps> = ({ initialData, submissionId, customizedCardId }) => {
  const [activeTab, setActiveTab] = useState<'content' | 'templates' | 'layout'>('content');
  
  // Template selection
  const [selectedTemplate, setSelectedTemplate] = useState<CardTemplate>(DEFAULT_TEMPLATE);
  
  // Form data with all sections
  const [formData, setFormData] = useState<any>(() => ({
    ...DEFAULT_TEMPLATE.sampleData,
    // Default contact form
    contactForm: {
      title: 'Get In Touch',
      description: 'Send me a message and I\'ll get back to you within 24 hours',
      fields: ['Name', 'Email', 'Subject', 'Message']
    }
  }));

  // Populate form data when initialData is provided
  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        ...initialData
      }));

      // Apply saved layout if available
      if (initialData.layout?.sectionOrder) {
        const savedOrder = initialData.layout.sectionOrder;
        const savedStates = initialData.layout.sectionStates || {};
        
        setSections(prev => {
          const orderMap: Record<string, number> = {};
          savedOrder.forEach((key: string, idx: number) => {
            orderMap[key] = idx + 1;
          });
          
          return prev.map(s => {
            const key = s.id === 'profile' ? 'profileHeader' : 
                       s.id === 'contact' ? 'contactDetails' : s.id;
            const newOrder = orderMap[key] ?? s.order;
            const isEnabled = savedStates[key] !== undefined ? savedStates[key] : (key in orderMap);
            return { ...s, enabled: isEnabled, order: newOrder };
          }).sort((a, b) => a.order - b.order);
        });
      }

      // Apply saved template if available
      if (initialData.layout?.cardLayout) {
        const savedTemplate = CARD_TEMPLATES.find(t => t.id === initialData.layout?.cardLayout);
        if (savedTemplate) {
          setSelectedTemplate(savedTemplate);
        }
      }
    }
  }, [initialData]);

  // Set savedCardId when editing an existing customized card
  useEffect(() => {
    console.log('CardGenerator received customizedCardId:', customizedCardId);
    if (customizedCardId) {
      console.log('Setting savedCardId to:', customizedCardId);
      setSavedCardId(customizedCardId);
    }
  }, [customizedCardId]);

  // Design customization - removed as we now use templates

  // Available sections with order - initialized from template
  const [sections, setSections] = useState<CardSection[]>(() => {
    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
      'profile': User,
      'contact': Phone,
      'social': Facebook,
      'about': User,
      'services': Briefcase,
      'portfolio': Image,
      'appointments': Calendar,
      'location': MapPin,
      'appDownload': Smartphone,
      'contactForm': MessageSquare,
      'upcomingEvents': Calendar,
      'bookingInfo': Calendar,
      'products': Image,
      'storeHours': Clock,
      'shippingInfo': Truck,
      'skills': Star,
      'awards': Award,
      'credentials': GraduationCap,
      'insuranceAccepted': Shield
    };
    
    return DEFAULT_TEMPLATE.fields.sections.map(section => ({
      id: section.id,
      name: section.name,
      enabled: section.enabled,
      icon: iconMap[section.id] || User,
      order: section.order
    }));
  });

  // Persisted id for update flow
  const [savedCardId, setSavedCardId] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  // Map UI design + sections to backend schema
  const buildPayload = () => {
    const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);
    
    const sectionOrder = enabledSections.map(s => {
      switch (s.id) {
        case 'profile': return 'profileHeader';
        case 'contact': return 'contactDetails';
        case 'social': return 'social';
        case 'about': return 'about';
        case 'services': return 'services';
        case 'portfolio': return 'portfolio';
        case 'appointments': return 'appointments';
        case 'location': return 'location';
        case 'appDownload': return 'appDownload';
        case 'contactForm': return 'contactForm';
        default: return s.id;
      }
    });

    // Create section states object to track which sections are enabled/disabled
    const sectionStates: Record<string, boolean> = {};
    sections.forEach(s => {
      const key = s.id === 'profile' ? 'profileHeader' : 
                 s.id === 'contact' ? 'contactDetails' : s.id;
      sectionStates[key] = s.enabled;
    });

    const payload: Record<string, unknown> = {
      ...formData,
      design: {
        colors: {
          background: selectedTemplate.theme.colors.background,
          text: selectedTemplate.theme.colors.text,
          accent: selectedTemplate.theme.colors.accent
        },
        fontFamily: selectedTemplate.theme.fonts.primary,
        theme: selectedTemplate.id
      },
      layout: {
        sectionOrder,
        sectionStates, // Save which sections are enabled/disabled
        cardLayout: selectedTemplate.id
      }
    };
    
    // Link to submission if provided
    if (submissionId) {
      payload.submissionId = submissionId;
    }
    
    console.log('Building payload with submissionId:', submissionId);
    console.log('Section order:', sectionOrder);
    console.log('Section states:', sectionStates);
    
    return payload;
  };


  const handleSave = async () => {
    try {
      const authData = getAuthData();
      if (!authData?.token) {
        alert('Please login first to save cards.');
        return;
      }

      const payload = buildPayload();
      console.log('Current savedCardId:', savedCardId);
      console.log('Will update existing card:', !!savedCardId);
      
      if (savedCardId) {
        console.log('Updating existing card with ID:', savedCardId);
        const updated = await updateCard(savedCardId, payload, authData.token);
        setSavedCardId(updated._id);
        setIsSaved(true);
        alert('Card updated successfully!');
        return;
      }
      console.log('Creating new card');
      const created = await createCard(payload, authData.token);
      setSavedCardId(created._id);
      setIsSaved(true);
      alert('Card saved successfully!');
    } catch (error) {
      console.error('Save failed:', error);
      alert(`Failed to save card: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };


  const handleLogout = () => {
    clearAuthData();
    setSavedCardId(null);
    setIsSaved(false);
    alert('Logged out successfully!');
    // You might want to redirect to login page here
  };


  // Removed unused fonts and colorPresets as we now use templates

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setIsSaved(false); // Mark as unsaved when user makes changes
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as Record<string, unknown>),
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    setIsSaved(false);
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).map((item, i) => 
        i === index ? value : item
      )
    }));
  };

  const addArrayItem = (field: string) => {
    setIsSaved(false);
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof typeof prev] as string[]), '']
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setIsSaved(false);
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).filter((_, i) => i !== index)
    }));
  };

  const handleSectionToggle = (sectionId: string) => {
    setIsSaved(false);
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? { ...section, enabled: !section.enabled }
        : section
    ));
  };

  const moveSectionUp = (sectionId: string) => {
    setIsSaved(false);
    setSections(prev => {
      const sectionIndex = prev.findIndex(s => s.id === sectionId);
      if (sectionIndex > 0) {
        const newSections = [...prev];
        [newSections[sectionIndex - 1], newSections[sectionIndex]] = 
        [newSections[sectionIndex], newSections[sectionIndex - 1]];
        return newSections.map((section, index) => ({ ...section, order: index + 1 }));
      }
      return prev;
    });
  };

  const moveSectionDown = (sectionId: string) => {
    setIsSaved(false);
    setSections(prev => {
      const sectionIndex = prev.findIndex(s => s.id === sectionId);
      if (sectionIndex < prev.length - 1) {
        const newSections = [...prev];
        [newSections[sectionIndex], newSections[sectionIndex + 1]] = 
        [newSections[sectionIndex + 1], newSections[sectionIndex]];
        return newSections.map((section, index) => ({ ...section, order: index + 1 }));
      }
      return prev;
    });
  };

  const CardPreview = () => {
    return (
      <CardSelector 
        templateId={selectedTemplate.id}
        data={formData}
        template={selectedTemplate}
      />
    );
  };

  // Removed renderSection function as we now use dedicated card components
  

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Card Generator</h1>
          <p className="text-gray-600 mt-1">Create and customize business cards with live preview</p>
        </div>
        <div className="flex items-center space-x-3">
          {isSaved && (
            <div className="flex items-center space-x-2 text-green-600 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Saved</span>
            </div>
          )}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Logged in as: {getAuthData()?.user?.username || 'Unknown'}</span>
            <button onClick={handleLogout} className="text-red-600 hover:text-red-800">
              Logout
            </button>
          </div>
          <button onClick={handleSave} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>{savedCardId ? 'Update' : 'Save Card'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'content', name: 'Content', icon: Type },
                { id: 'templates', name: 'Templates', icon: Sparkles },
                { id: 'layout', name: 'Layout', icon: Move }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'content' | 'templates' | 'layout')}
                    className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6 max-h-[600px] overflow-y-auto">
            {/* Content Tab */}
            {activeTab === 'content' && (
              <div className="space-y-8">
                {/* Profile Header */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Profile Header
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={formData.name || ''}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                      <input
                        type="text"
                        value={formData.title || ''}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        value={formData.company || ''}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                      <input
                        type="text"
                        value={formData.tagline || ''}
                        onChange={(e) => handleInputChange('tagline', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Phone className="h-5 w-5 mr-2" />
                    Contact Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone || ''}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                      <input
                        type="url"
                        value={formData.website || ''}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <input
                        type="text"
                        value={formData.address || ''}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* About Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">About</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">About Description</label>
                    <textarea
                      value={formData.about || ''}
                      onChange={(e) => handleInputChange('about', e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Services */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Services
                  </h3>
                  <div className="space-y-2">
                    {(formData.services || []).map((service, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={service}
                          onChange={(e) => handleArrayChange('services', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => removeArrayItem('services', index)}
                          className="text-red-500 hover:text-red-700 px-2 py-2"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('services')}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      + Add Service
                    </button>
                  </div>
                </div>

                {/* App Download */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Smartphone className="h-5 w-5 mr-2" />
                    App Download
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">App Name</label>
                      <input
                        type="text"
                        value={formData.appDownload?.appName || ''}
                        onChange={(e) => handleInputChange('appDownload.appName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <input
                        type="text"
                        value={formData.appDownload?.description || ''}
                        onChange={(e) => handleInputChange('appDownload.description', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Contact Form
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Form Title</label>
                      <input
                        type="text"
                        value={formData.contactForm?.title || ''}
                        onChange={(e) => handleInputChange('contactForm.title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <input
                        type="text"
                        value={formData.contactForm?.description || ''}
                        onChange={(e) => handleInputChange('contactForm.description', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Templates Tab */}
            {activeTab === 'templates' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose a Card Template</h3>
                  <p className="text-sm text-gray-600 mb-6">Select a pre-designed template for your business type</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CARD_TEMPLATES.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => {
                          setIsSaved(false);
                          setSelectedTemplate(template);
                          // Update form data with template sample data
                          setFormData(prev => ({
                            ...prev,
                            ...template.sampleData,
                            contactForm: prev.contactForm // Keep existing contact form
                          }));
                          // Update sections based on template
                          const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
                            'profile': User,
                            'contact': Phone,
                            'social': Facebook,
                            'about': User,
                            'services': Briefcase,
                            'portfolio': Image,
                            'appointments': Calendar,
                            'location': MapPin,
                            'appDownload': Smartphone,
                            'contactForm': MessageSquare,
                            'upcomingEvents': Calendar,
                            'bookingInfo': Calendar,
                            'products': Image,
                            'storeHours': Clock,
                            'shippingInfo': Truck,
                            'skills': Star,
                            'awards': Award,
                            'credentials': GraduationCap,
                            'insuranceAccepted': Shield
                          };
                          
                          setSections(template.fields.sections.map(section => ({
                            id: section.id,
                            name: section.name,
                            enabled: section.enabled,
                            icon: iconMap[section.id] || User,
                            order: section.order
                          })));
                        }}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedTemplate.id === template.id
                            ? 'border-blue-500 ring-2 ring-blue-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="text-2xl">{template.icon}</div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{template.name}</h4>
                            <p className="text-sm text-gray-600">{template.description}</p>
                            <p className="text-xs text-gray-500">{template.category}</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                          {template.preview}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Layout Tab */}
            {activeTab === 'layout' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Card Sections</label>
                  <p className="text-sm text-gray-600 mb-4">Toggle sections on/off and reorder them using the arrows</p>
                  <div className="space-y-3">
                    {sections.map((section, index) => {
                      const Icon = section.icon;
                      return (
                        <div
                          key={section.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                        >
                          <div className="flex items-center space-x-3">
                            <GripVertical className="h-4 w-4 text-gray-400" />
                            <Icon className="h-5 w-5 text-gray-600" />
                            <span className="font-medium text-gray-900">{section.name}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => moveSectionUp(section.id)}
                              disabled={index === 0}
                              className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              ↑
                            </button>
                            <button
                              onClick={() => moveSectionDown(section.id)}
                              disabled={index === sections.length - 1}
                              className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              ↓
                            </button>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={section.enabled}
                                onChange={() => handleSectionToggle(section.id)}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
          <div className="flex items-center space-x-2 mb-4">
            <Eye className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            <CardPreview />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardGenerator;