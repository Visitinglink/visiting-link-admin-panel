import React, { useState, useEffect } from 'react';
import { createCard, updateCard } from '../api/cards';
import { getAuthData, clearAuthData } from '../api/auth';
import { 
  Save, 
  Eye, 
  Palette, 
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
  Layout,
  Sparkles
} from 'lucide-react';
import { CARD_LAYOUTS, CARD_THEMES, DEFAULT_LAYOUT, DEFAULT_THEME, CardLayout, CardTheme } from '../types/cardLayouts';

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
  const [activeTab, setActiveTab] = useState<'content' | 'design' | 'themes' | 'layout'>('content');
  
  // Layout and theme selection
  const [selectedLayout, setSelectedLayout] = useState<CardLayout>(DEFAULT_LAYOUT);
  const [selectedTheme, setSelectedTheme] = useState<CardTheme>(DEFAULT_THEME);
  
  // Form data with all sections
  const [formData, setFormData] = useState({
    // Profile Header
    name: 'John Doe',
    title: 'Founder & CEO',
    company: 'TechCorp Inc.',
    tagline: 'Building Better Business',
    profilePic: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    
    // Contact Details
    email: 'john@techcorp.com',
    phone: '+1 (555) 123-4567',
    website: 'www.techcorp.com',
    
    // Location
    location: 'San Francisco, CA',
    address: '123 Tech Street, San Francisco, CA 94105',
    
    // About
    about: 'Experienced entrepreneur with 10+ years in tech industry. Passionate about innovation and building products that make a difference in people\'s lives.',
    
    // Services
    services: ['Strategy Consulting', 'Product Development', 'Digital Transformation', 'Team Leadership'],
    
    // Portfolio
    portfolio: [
      { title: 'TechApp Mobile', description: 'Revolutionary mobile application', image: 'https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' },
      { title: 'E-commerce Platform', description: 'Full-stack web solution', image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' },
      { title: 'AI Analytics Tool', description: 'Data-driven insights platform', image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' }
    ],
    
    // Appointments
    appointments: [
      { day: 'Monday', time: '9:00 AM - 5:00 PM', available: true },
      { day: 'Tuesday', time: '9:00 AM - 5:00 PM', available: true },
      { day: 'Wednesday', time: '9:00 AM - 3:00 PM', available: true },
      { day: 'Thursday', time: '9:00 AM - 5:00 PM', available: false },
      { day: 'Friday', time: '9:00 AM - 4:00 PM', available: true }
    ],
    
    // App Download
    appDownload: {
      appName: 'TechCorp Mobile',
      description: 'Download our mobile app for better experience',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.techcorp.app',
      appStoreUrl: 'https://apps.apple.com/app/techcorp-mobile/id123456789'
    },
    
    // Social Media
    social: {
      facebook: 'facebook.com/johndoe',
      instagram: 'instagram.com/johndoe',
      linkedin: 'linkedin.com/in/johndoe',
      twitter: 'twitter.com/johndoe'
    },
    
    // Contact Form
    contactForm: {
      title: 'Get In Touch',
      description: 'Send me a message and I\'ll get back to you within 24 hours',
      fields: ['Name', 'Email', 'Subject', 'Message']
    }
  });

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

      // Apply saved design if available
      if (initialData.design) {
        setDesign(prev => ({
          ...prev,
          backgroundColor: initialData.design?.colors?.background || prev.backgroundColor,
          textColor: initialData.design?.colors?.text || prev.textColor,
          font: initialData.design?.fontFamily || prev.font
        }));
        
        // Apply saved theme if available
        if (initialData.design?.theme) {
          const savedTheme = CARD_THEMES.find(t => t.id === initialData.design?.theme);
          if (savedTheme) {
            setSelectedTheme(savedTheme);
          }
        }
      }
      
      // Apply saved layout if available
      if (initialData.layout?.cardLayout) {
        const savedLayout = CARD_LAYOUTS.find(l => l.id === initialData.layout?.cardLayout);
        if (savedLayout) {
          setSelectedLayout(savedLayout);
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

  // Design customization
  const [design, setDesign] = useState({
    backgroundColor: '#3B82F6',
    textColor: '#FFFFFF',
    font: 'Roboto, sans-serif'
  });

  // Available sections with order
  const [sections, setSections] = useState<CardSection[]>([
    { id: 'profile', name: 'Profile Header', enabled: true, icon: User, order: 1 },
    { id: 'contact', name: 'Contact Details', enabled: true, icon: Phone, order: 2 },
    { id: 'social', name: 'Social Media', enabled: true, icon: Facebook, order: 3 },
    { id: 'about', name: 'About Section', enabled: true, icon: User, order: 4 },
    { id: 'services', name: 'Services', enabled: true, icon: Briefcase, order: 5 },
    { id: 'portfolio', name: 'Portfolio', enabled: true, icon: Image, order: 6 },
    { id: 'appointments', name: 'Appointments', enabled: true, icon: Calendar, order: 7 },
    { id: 'location', name: 'Location', enabled: true, icon: MapPin, order: 8 },
    { id: 'appDownload', name: 'App Download', enabled: true, icon: Smartphone, order: 9 },
    { id: 'contactForm', name: 'Contact Form', enabled: true, icon: MessageSquare, order: 10 },
  ]);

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
          background: selectedTheme.colors.background,
          text: selectedTheme.colors.text,
          accent: selectedTheme.colors.accent
        },
        fontFamily: selectedTheme.fonts.primary,
        theme: selectedTheme.id
      },
      layout: {
        sectionOrder,
        sectionStates, // Save which sections are enabled/disabled
        cardLayout: selectedLayout.id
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


  const fonts = [
    { name: 'Roboto', value: 'Roboto, sans-serif' },
    { name: 'Poppins', value: 'Poppins, sans-serif' },
    { name: 'Open Sans', value: 'Open Sans, sans-serif' },
    { name: 'Inter', value: 'Inter, sans-serif' },
    { name: 'Helvetica', value: 'Helvetica, Arial, sans-serif' }
  ];

  const colorPresets = [
    { name: 'Blue', primary: '#3B82F6', secondary: '#1E40AF' },
    { name: 'Purple', primary: '#8B5CF6', secondary: '#7C3AED' },
    { name: 'Green', primary: '#10B981', secondary: '#059669' },
    { name: 'Orange', primary: '#F59E0B', secondary: '#D97706' },
    { name: 'Red', primary: '#EF4444', secondary: '#DC2626' },
    { name: 'Indigo', primary: '#6366F1', secondary: '#4F46E5' },
  ];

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
    const enabledSections = sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);
    
    // For side-by-side layouts, separate profile from other sections
    const profileSection = enabledSections.find(s => s.id === 'profile');
    const otherSections = enabledSections.filter(s => s.id !== 'profile');
    
    return (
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
            {profileSection && (
              <div className={selectedLayout.styles.profile}>
                <img 
                  src={formData.profilePic}
                  alt={formData.name}
                  className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-white shadow-lg"
                />
                <h1 className="text-lg font-bold mb-1">{formData.name}</h1>
                <p className="text-xs opacity-90 mb-1">{formData.title}</p>
                <p className="text-xs opacity-75 mb-2">{formData.company}</p>
                {formData.tagline && (
                  <p className="text-xs italic opacity-80">"{formData.tagline}"</p>
                )}
              </div>
            )}
            
            {/* Content Sections */}
            <div className="flex-1">
              {otherSections.map((section) => {
                return renderSection(section);
              })}
            </div>
          </div>
        ) : (
          /* For vertical layouts, render all sections normally */
          enabledSections.map((section) => {
            return renderSection(section);
          })
        )}
      </div>
    );
  };

  const renderSection = (section: CardSection) => {
    switch (section.id) {
      case "profile":
        if (selectedLayout.id === "modern") return null;
        return (
          <div key={section.id} className={selectedLayout.styles.profile}>
            <img
              src={formData.profilePic}
              alt={formData.name}
              className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-3 border-white shadow-lg"
            />
            <h1 className="text-2xl font-bold mb-1">{formData.name}</h1>
            <p className="opacity-90 mb-1">{formData.title}</p>
            <p className="text-sm opacity-75 mb-2">{formData.company}</p>
            {formData.tagline && (
              <p className="text-sm italic opacity-80">"{formData.tagline}"</p>
            )}
          </div>
        );
  
      case "contact":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              Contact Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Phone className="h-3 w-3 mr-2 opacity-75" />
                <span>{formData.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-3 w-3 mr-2 opacity-75" />
                <span>{formData.email}</span>
              </div>
              <div className="flex items-center">
                <Globe className="h-3 w-3 mr-2 opacity-75" />
                <span>{formData.website}</span>
              </div>
            </div>
          </div>
        );
  
      case "social":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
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
        );
  
      case "about":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <User className="h-4 w-4 mr-2" />
              About
            </h3>
            <p className="text-sm opacity-90 leading-relaxed">{formData.about}</p>
          </div>
        );
  
      case "services":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <Briefcase className="h-4 w-4 mr-2" />
              Services
            </h3>
            <div className="flex flex-wrap gap-2">
              {formData.services.map((service, index) => (
                <span key={index} className="bg-white bg-opacity-20 px-2 py-1 rounded-md text-xs">
                  {service}
                </span>
              ))}
            </div>
          </div>
        );
  
      case "portfolio":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <Image className="h-4 w-4 mr-2" />
              Portfolio
            </h3>
            <div className="space-y-3">
              {formData.portfolio.slice(0, 2).map((item, index) => (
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
        );
  
      case "appointments":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Appointments
            </h3>
            <div className="space-y-2">
              {formData.appointments.slice(0, 3).map((slot, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span>{slot.day}</span>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      slot.available
                        ? "bg-green-500 bg-opacity-20 text-green-100"
                        : "bg-red-500 bg-opacity-20 text-red-100"
                    }`}
                  >
                    {slot.available ? "Available" : "Booked"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
  
      case "location":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Location
            </h3>
            <div className="text-sm space-y-2">
              <p>{formData.address}</p>
              <div className="bg-white bg-opacity-20 rounded p-2 text-center">
                <MapPin className="h-8 w-8 mx-auto mb-1 opacity-75" />
                <p className="text-xs opacity-75">Google Maps Preview</p>
              </div>
            </div>
          </div>
        );
  
      case "appDownload":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <Smartphone className="h-4 w-4 mr-2" />
              Download App
            </h3>
            <div className="text-center">
              <p className="text-sm mb-3">{formData.appDownload.appName}</p>
              <p className="text-xs opacity-75 mb-3">{formData.appDownload.description}</p>
              <div className="flex justify-center space-x-2">
                <div className="bg-white bg-opacity-20 px-3 py-1 rounded text-xs">Play Store</div>
                <div className="bg-white bg-opacity-20 px-3 py-1 rounded text-xs">App Store</div>
              </div>
            </div>
          </div>
        );
  
      case "contactForm":
        return (
          <div key={section.id} className={selectedLayout.styles.sections}>
            <h3 className="font-semibold mb-3 flex items-center">
              <MessageSquare className="h-4 w-4 mr-2" />
              {formData.contactForm.title}
            </h3>
            <p className="text-xs opacity-75 mb-3">{formData.contactForm.description}</p>
            <div className="space-y-2">
              {formData.contactForm.fields.slice(0, 2).map((field, index) => (
                <div key={index} className="bg-white bg-opacity-20 rounded px-2 py-1">
                  <p className="text-xs opacity-75">{field}</p>
                </div>
              ))}
              <div className="bg-white bg-opacity-30 rounded px-2 py-1 text-center">
                <p className="text-xs">Send Message</p>
              </div>
            </div>
          </div>
        );
  
      default:
        return null;
    }
  };
  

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
                { id: 'design', name: 'Design', icon: Palette },
                { id: 'themes', name: 'Themes', icon: Sparkles },
                { id: 'layout', name: 'Layout', icon: Move }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as 'content' | 'design' | 'themes' | 'layout')}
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
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
                      <input
                        type="text"
                        value={formData.tagline}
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
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                      <input
                        type="url"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <input
                        type="text"
                        value={formData.address}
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
                      value={formData.about}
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
                    {formData.services.map((service, index) => (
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
                        value={formData.appDownload.appName}
                        onChange={(e) => handleInputChange('appDownload.appName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <input
                        type="text"
                        value={formData.appDownload.description}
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
                        value={formData.contactForm.title}
                        onChange={(e) => handleInputChange('contactForm.title', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <input
                        type="text"
                        value={formData.contactForm.description}
                        onChange={(e) => handleInputChange('contactForm.description', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Design Tab */}
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Color Presets</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {colorPresets.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => {
                          setIsSaved(false);
                          setDesign(prev => ({ ...prev, backgroundColor: preset.primary }));
                        }}
                        className="p-3 rounded-lg border-2 border-gray-200 hover:border-gray-300 transition-colors text-white font-medium"
                        style={{ backgroundColor: preset.primary }}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={design.backgroundColor}
                        onChange={(e) => {
                          setIsSaved(false);
                          setDesign(prev => ({ ...prev, backgroundColor: e.target.value }));
                        }}
                        className="h-10 w-20 rounded border border-gray-300"
                      />
                      <input
                        type="text"
                        value={design.backgroundColor}
                        onChange={(e) => {
                          setIsSaved(false);
                          setDesign(prev => ({ ...prev, backgroundColor: e.target.value }));
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={design.textColor}
                        onChange={(e) => {
                          setIsSaved(false);
                          setDesign(prev => ({ ...prev, textColor: e.target.value }));
                        }}
                        className="h-10 w-20 rounded border border-gray-300"
                      />
                      <input
                        type="text"
                        value={design.textColor}
                        onChange={(e) => {
                          setIsSaved(false);
                          setDesign(prev => ({ ...prev, textColor: e.target.value }));
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                  <select
                    value={design.font}
                    onChange={(e) => {
                      setIsSaved(false);
                      setDesign(prev => ({ ...prev, font: e.target.value }));
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {fonts.map((font) => (
                      <option key={font.name} value={font.value}>
                        {font.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Themes Tab */}
            {activeTab === 'themes' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose a Theme</h3>
                  <p className="text-sm text-gray-600 mb-6">Select a pre-designed theme that includes colors, fonts, and effects</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CARD_THEMES.map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() => {
                          setIsSaved(false);
                          setSelectedTheme(theme);
                        }}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedTheme.id === theme.id
                            ? 'border-blue-500 ring-2 ring-blue-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <div 
                            className="w-8 h-8 rounded-full border-2 border-white shadow-lg"
                            style={{ backgroundColor: theme.colors.primary }}
                          ></div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{theme.name}</h4>
                            <p className="text-sm text-gray-600">{theme.description}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <div 
                            className="w-4 h-4 rounded border"
                            style={{ backgroundColor: theme.colors.primary }}
                          ></div>
                          <div 
                            className="w-4 h-4 rounded border"
                            style={{ backgroundColor: theme.colors.secondary }}
                          ></div>
                          <div 
                            className="w-4 h-4 rounded border"
                            style={{ backgroundColor: theme.colors.accent }}
                          ></div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose a Layout</h3>
                  <p className="text-sm text-gray-600 mb-6">Select how your card sections are arranged</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CARD_LAYOUTS.map((layout) => (
                      <button
                        key={layout.id}
                        onClick={() => {
                          setIsSaved(false);
                          setSelectedLayout(layout);
                        }}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          selectedLayout.id === layout.id
                            ? 'border-blue-500 ring-2 ring-blue-200'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-3">
                          <Layout className="h-6 w-6 text-gray-600" />
                          <div>
                            <h4 className="font-semibold text-gray-900">{layout.name}</h4>
                            <p className="text-sm text-gray-600">{layout.description}</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                          {layout.preview}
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