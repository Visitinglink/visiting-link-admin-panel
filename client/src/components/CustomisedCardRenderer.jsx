import { Globe, Mail, MapPinIcon, Phone, X, Heart, Loader2, Check, InstagramIcon, LinkedinIcon, FacebookIcon, YoutubeIcon } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { createAppointment } from '../api/appointments.js';
import UserAuthModal from './UserAuthModal.jsx';
import AdminNotificationModal from './AdminNotificationModal.jsx';
import UnsaveConfirmModal from './UnsaveConfirmModal.jsx';
import { useAuth } from '../contexts/AuthContext';
import { saveCard, getSavedCards, removeSavedCard } from '../api/auth';

// Normalize raw values into arrays when entered as comma/newline separated strings
function normalizeList(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string') {
    return value
      .split(/\n|,/)
      .map(s => s.trim())
      .filter(Boolean);
  }
  return [];
}

// Respect hidden fields for contact/info items
function isVisible(fieldName, hiddenFields) {
  return !(hiddenFields || []).includes(fieldName);
}

const CustomisedCardRenderer = ({ cardData, cardId, hiddenFields = [], customisations = {} }) => {
  const { user, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showUnsaveModal, setShowUnsaveModal] = useState(false);
  const [isCardSaved, setIsCardSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedCards, setSavedCards] = useState([]);

  // Support the new structured customCardData API as the primary source
  const structured = cardData?.customCardData || {};

  // Theme/colors
  const theme = structured.theme || {};
  const themeTextColors = theme.textColor || {};

  // Section ordering/visibility (new API)
  const layoutConf = structured.layout || {};

  // Default section order if not specified; prefer new API
  const defaultSectionOrder = ['cover', 'about', 'achievements', 'primaryCTA', 'clients', 'affiliation', 'socialLinks', 'contact', 'visitOffice', 'appLinks', 'founder', 'team', 'finalCTA'];
  const sectionOrder = Array.isArray(layoutConf.sectionOrder) && layoutConf.sectionOrder.length > 0
    ? layoutConf.sectionOrder
    : (customisations.sectionOrder || defaultSectionOrder);
  
  // Default text colors
  const textColors = {
    heading: themeTextColors.heading || customisations.textColors?.heading || '#111827',
    paragraph: themeTextColors.paragraph || customisations.textColors?.paragraph || '#374151'
  };

  // Default section visibility (all visible by default)
  const sectionVisibility = {
    // old API
    ...(customisations.sectionVisibility || {}),
    // new API - map array of hidden sections into boolean map
    ...(Array.isArray(layoutConf.hiddenSections)
      ? layoutConf.hiddenSections.reduce((acc, key) => { acc[key] = false; return acc; }, {})
      : {})
  };

  // Determine if a section should be shown based on visibility from both old/new APIs
  const shouldShowSection = React.useCallback((key) => {
    const alias = {
      socialLinks: 'social',
      cover: 'cover',
      primaryCTA: 'primaryCTA',
      visitOffice: 'visitOffice',
      appLinks: 'appLinks',
      finalCTA: 'finalCTA'
    };
    const k = key;
    const alt = alias[key];
    const hiddenOld = sectionVisibility[k] === false || (alt && sectionVisibility[alt] === false);
    return !hiddenOld; // true means visible
  }, [sectionVisibility]);

  // Get section icon (support aliases like socialLinks -> social)
  const getSectionIcon = (sectionId) => {
    const aliases = {
      socialLinks: 'social',
      contact: 'contact',
      clients: 'clients',
      achievements: 'achievements',
      services: 'services',
      about: 'about',
      visitOffice: 'visitOffice',
      appLinks: 'appLinks',
      founder: 'founder',
      finalCTA: 'finalCTA',
      portfolio: 'portfolio',
      affiliation: 'affiliation'
    };
    const icons = customisations.sectionIcons || {};
    return icons[sectionId] || icons[aliases[sectionId]] || null;
  };

  // Get section heading (custom or default)
  const getSectionHeading = (sectionId, defaultHeading) => {
    return structured.sectionHeadings?.[sectionId] || defaultHeading;
  };

  // Create a normalized view of card data to support multiple key names
  const normalized = React.useMemo(() => {
    const get = (...keys) => keys.find(k => cardData && cardData[k] !== undefined && cardData[k] !== null);

    // Prefer new structured API
    const coverImage = structured.coverImage || customisations.coverImage || '';
    const backgroundImage = theme.backgroundImage || customisations.backgroundImage || customisations.background || '';

    const name = cardData?.name || structured.companyName || cardData?.company || cardData?.businessName || cardData?.companyName || '';
    const company = structured.companyName || cardData?.company || cardData?.businessName || cardData?.companyName || cardData?.name || '';
    const profilePic = structured.profileImage || cardData?.profilePic || cardData?.logo || cardData?.profile || '';
    const tagline = structured.tagline || cardData?.tagline || cardData?.title || '';

    const aboutBlock = structured.about || {};
    const aboutRawKey = get('about', 'aboutUs', 'about_us', 'aboutText', 'description', 'bio', 'message');
    const about = aboutBlock.description || (typeof aboutRawKey === 'string' ? aboutRawKey : (aboutRawKey || ''));
    const aboutIcons = Array.isArray(aboutBlock.icons) ? aboutBlock.icons : [];

    // Check new structured services first, then fallback to old format
    const structuredServices = Array.isArray(structured.services) ? structured.services : [];
    const servicesVal = structuredServices.length > 0 ? structuredServices : (cardData?.services ?? cardData?.serviceList ?? cardData?.servicesList ?? cardData?.offerings);
    let services = Array.isArray(servicesVal) ? servicesVal : normalizeList(servicesVal);
    if (services.length === 0) {
      // Auto-collect string fields like service1, service_2, Services3
      const collected = Object.entries(cardData || {})
        .filter(([k, v]) => /service/i.test(k) && typeof v === 'string')
        .sort(([a], [b]) => (a > b ? 1 : -1))
        .map(([, v]) => v)
        .filter(Boolean);
      if (collected.length) services = collected;
    }

    const workGallery = Array.isArray(cardData?.workGallery) ? cardData.workGallery.map(url => ({ image: url, title: '' })) : [];
    let portfolio = Array.isArray(cardData?.portfolio) ? cardData.portfolio : workGallery;
    // achievements grid in new API is separate from portfolio visuals
    const achievementsGrid = Array.isArray(structured.achievements) ? structured.achievements : [];
    if (portfolio.length === 0) {
      // Collect keys like work1Image, portfolio1Image, gallery1
      const imageEntries = Object.entries(cardData || {})
        .filter(([k, v]) => typeof v === 'string' && /^((work|portfolio|gallery).*(image)?\d+|image\d+)$/i.test(k))
        .map(([, url]) => ({ image: url, title: '' }));
      if (imageEntries.length) portfolio = imageEntries;
    }

    const achievementsVal = cardData?.achievements ?? cardData?.awards ?? cardData?.milestones ?? cardData?.achievementList;
    let achievements = normalizeList(achievementsVal);
    if (achievements.length === 0) {
      const collected = Object.entries(cardData || {})
        .filter(([k, v]) => /achievement/i.test(k) && typeof v === 'string')
        .sort(([a], [b]) => (a > b ? 1 : -1))
        .map(([, v]) => v)
        .filter(Boolean);
      if (collected.length) achievements = collected;
    }

    const clientsLogos = (structured.clients && Array.isArray(structured.clients.logos)) ? structured.clients.logos : [];
    const clientsGallery = (structured.clients && Array.isArray(structured.clients.gallery)) ? structured.clients.gallery : [];
    const clientsVal = cardData?.clients ?? cardData?.clientLogos ?? cardData?.logos ?? cardData?.ourClients;
    let clients = Array.isArray(clientsVal) ? clientsVal : normalizeList(clientsVal);
    if (clients.length === 0) {
      const collected = Object.entries(cardData || {})
        .filter(([k, v]) => /client/i.test(k) && typeof v === 'string')
        .sort(([a], [b]) => (a > b ? 1 : -1))
        .map(([, v]) => v)
        .filter(Boolean);
      if (collected.length) clients = collected;
    }

    const teamStructured = Array.isArray(structured.team) ? structured.team : [];
    const teamVal = teamStructured.length > 0 ? teamStructured : (cardData?.team ?? cardData?.teamMembers ?? []);
    let team = Array.isArray(teamVal) ? teamVal : [];
    if (team.length === 0) {
      // Try teamName1/teamRole1/teamPhoto1 pattern
      const members = [];
      for (let i = 1; i <= 12; i++) {
        const name = cardData?.[`teamName${i}`] || cardData?.[`memberName${i}`];
        const role = cardData?.[`teamRole${i}`] || cardData?.[`memberRole${i}`];
        const photo = cardData?.[`teamPhoto${i}`] || cardData?.[`memberPhoto${i}`];
        if (name || role || photo) members.push({ name, role, photo });
      }
      if (members.length) team = members;
    }

    const social = structured.socialLinks || cardData?.social || cardData?.socialLinks || {};

    const contactObj = cardData?.contact || {};
    const phone = (structured.contact && structured.contact.phone) || cardData?.phone || contactObj.phone || '';
    const email = (structured.contact && structured.contact.email) || cardData?.email || contactObj.email || '';
    const website = (structured.contact && structured.contact.website) || cardData?.website || contactObj.website || '';
    const address = (structured.contact && structured.contact.location) || cardData?.address || cardData?.location || contactObj.address || '';

    const officeAddress = cardData?.officeAddress || address;
    const directionsLink = (structured.visitOffice && structured.visitOffice.mapUrl) || cardData?.directionsLink || '';

    const appStoreUrl = (structured.appLinks && structured.appLinks.appStore) || cardData?.appStoreUrl || cardData?.appDownload?.appStoreUrl || '';
    const playStoreUrl = (structured.appLinks && structured.appLinks.playStore) || cardData?.playStoreUrl || cardData?.appDownload?.playStoreUrl || '';

    const founderName = (structured.founder && structured.founder.name) || cardData?.founderName || '';
    const founderTitle = (structured.founder && structured.founder.position) || cardData?.founderTitle || 'Post of Founder';
    const founderPhoto = (structured.founder && structured.founder.photo) || cardData?.founderPhoto || '';
    const founderMessage = (structured.founder && structured.founder.message) || cardData?.founderMessage || '';

    const primaryCtaText = (structured.finalCTA && structured.finalCTA.bookAppointment && structured.finalCTA.bookAppointment.text) || cardData?.primaryCtaText || '';
    const primaryCtaLink = (structured.finalCTA && structured.finalCTA.bookAppointment && structured.finalCTA.bookAppointment.url) || cardData?.primaryCtaLink || '';

    // CTA Title and Subtitle
    const ctaTitle = (structured.finalCTA && structured.finalCTA.ctaTitle) || cardData?.ctaTitle || 'Ready for Your Next Adventure?';
    const ctaSubtitle = (structured.finalCTA && structured.finalCTA.ctaSubtitle) || cardData?.ctaSubtitle || 'Contact Us Today!!';

    // YouTube Video
    const youtubeVideoUrl = (structured.youtubeVideo && structured.youtubeVideo.url) || cardData?.youtubeVideo?.url || '';

    // Secondary buttons from new API
    const secondaryButtons = (structured.finalCTA && Array.isArray(structured.finalCTA.secondaryButtons)) ? structured.finalCTA.secondaryButtons : [];
    const cta1Text = cardData?.cta1Text || (secondaryButtons[0]?.text || '');
    const cta1Link = cardData?.cta1Link || (secondaryButtons[0]?.url || '');
    const cta2Text = cardData?.cta2Text || (secondaryButtons[1]?.text || '');
    const cta2Link = cardData?.cta2Link || (secondaryButtons[1]?.url || '');
    const cta3Text = cardData?.cta3Text || (secondaryButtons[2]?.text || '');
    const cta3Link = cardData?.cta3Link || (secondaryButtons[2]?.url || '');

    const affiliationImage = (structured.affiliation && structured.affiliation.image) || cardData?.affiliationImage || '';
    const affiliationText = (structured.affiliation && structured.affiliation.text) || cardData?.affiliationText || '';

    return {
      coverImage,
      backgroundImage,
      name,
      company,
      profilePic,
      tagline,
      about,
      aboutIcons,
      services,
      portfolio,
      achievementsGrid,
      achievements,
      clients,
      clientsLogos,
      clientsGallery,
      team,
      social,
      phone,
      email,
      website,
      address,
      officeAddress,
      directionsLink,
      appStoreUrl,
      playStoreUrl,
      founderName,
      founderTitle,
      founderPhoto,
      founderMessage,
      primaryCtaText,
      primaryCtaLink,
      ctaTitle,
      ctaSubtitle,
      youtubeVideoUrl,
      cta1Text,
      cta1Link,
      cta2Text,
      cta2Link,
      cta3Text,
      cta3Link,
      affiliationImage,
      affiliationText,
    };
  }, [cardData]);

  const [isAppointmentOpen, setIsAppointmentOpen] = React.useState(false);
  const [apptName, setApptName] = React.useState('');
  const [apptEmail, setApptEmail] = React.useState('');
  const [apptPhone, setApptPhone] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [submitMessage, setSubmitMessage] = React.useState('');
  const [apptMessage, setApptMessage] = React.useState('');

  const effectiveCardId = cardId || cardData?._id || cardData?.cardId;

  // Helper function to extract YouTube video ID from URL
  const getYouTubeVideoId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      // Only check saved cards for regular users, not admin users
      if (!user?.isAdmin && user?.role !== 'admin' && user?.role !== 'superadmin') {
        checkIfCardSaved();
      }
    }
  }, [isAuthenticated, user, cardId]);

  const checkIfCardSaved = async () => {
    try {
      // Skip checking saved cards for admin users
      if (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin') {
        setIsCardSaved(false);
        return;
      }

      const response = await getSavedCards();
      const userSavedCards = response.data.savedCards || [];
      const isSaved = userSavedCards.some(savedCard => savedCard._id === cardId);
      setIsCardSaved(isSaved);
      setSavedCards(userSavedCards);
    } catch (error) {
      // console.error('Error checking saved cards:', error);
      // If it's an admin user error, just set as not saved
      if (error.message.includes('Admin users cannot access saved cards')) {
        setIsCardSaved(false);
      }
    }
  };

  const handleSaveCard = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    // Check if user is admin/superadmin
    if (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin') {
      setShowAdminModal(true);
      return;
    }

    if (isCardSaved) {
      // Show confirmation modal for unsaving
      setShowUnsaveModal(true);
      return;
    }

    setSaving(true);
    try {
      // Save the card
      await saveCard(cardId);
      setIsCardSaved(true);
      alert('Card saved successfully!');
    } catch (error) {
      // console.error('Error saving card:', error);
      if (error.message.includes('Admin users cannot save cards')) {
        setShowAdminModal(true);
      } else {
        alert('Failed to save card. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleUnsaveConfirm = async () => {
    setSaving(true);
    setShowUnsaveModal(false);
    
    try {
      await removeSavedCard(cardId);
      setIsCardSaved(false);
      alert('Card removed from saved cards!');
    } catch (error) {
      // console.error('Error removing card:', error);
      alert('Failed to remove card. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleAuthSuccess = async (userData, cardIdToSave) => {
    // After successful login/registration, save the card
    try {
      await saveCard(cardIdToSave);
      setIsCardSaved(true);
      alert('Card saved successfully!');
    } catch (error) {
      // console.error('Error saving card after auth:', error);
      alert('Failed to save card. Please try again.');
    }
  };

  const handleOpenAppointment = (e) => {
    e.preventDefault();
    setIsAppointmentOpen(true);
  };

  const handleSubmitAppointment = async (e) => {
    e.preventDefault();
    if (!effectiveCardId) {
      alert('Card ID not found. This might be a preview mode. Please save the card first or try again later.');
      return;
    }
    if (!apptName || !apptEmail || !apptPhone || !apptMessage) {
      alert('Please fill in name, email, phone number, and message.');
      return;
    }
    try {
      setSubmitting(true);
      setSubmitMessage('');
      await createAppointment({
        cardId: effectiveCardId,
        name: apptName,
        email: apptEmail,
        phone: apptPhone,
        message: apptMessage
      });
      setSubmitMessage('Appointment submitted successfully!');
      setApptName('');
      setApptEmail('');
      setApptPhone('');
      setApptMessage('');
      setIsAppointmentOpen(false);
    } catch (err) {
      setSubmitMessage(err?.message || 'Failed to submit appointment');
      alert(submitMessage || 'Failed to submit appointment');
    } finally {
      setSubmitting(false);
    }
  };

  // Render a section based on its type
  const renderSection = (sectionId) => {
    // Skip if section is hidden
    if (!shouldShowSection(sectionId)) {
      return null;
    }

    const sectionIcon = getSectionIcon(sectionId);
    
    switch (sectionId) {
      case 'about':
        return (
          <div key="about" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="About" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('about', 'About')}
              </h3>
            </div>
            <p className="text-sm" style={{ color: textColors.paragraph }}>
              {normalized.about || 'We are a passionate team delivering quality services to our clients.'}
            </p>
          </div>
        );

      case 'services':
        const services = normalized.services && normalized.services.length > 0
          ? normalized.services
          : [
              { name: 'Quality Service', description: 'High-quality solutions tailored to your needs', price: '$99' },
              { name: 'Expert Support', description: '24/7 professional support and guidance', price: '$149' },
              { name: 'Premium Experience', description: 'Unmatched service experience and results', price: '$199' }
            ];
        return (
          <div key="services" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Services" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('services', 'Services')}
              </h3>
            </div>
            <div className="space-y-3">
              {services.map((service, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-3 hover:bg-[#ffffff3d] duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm" style={{ color: textColors.heading }}>
                      {typeof service === 'string' ? service : service.name || `Service ${index + 1}`}
                    </h4>
                    {typeof service === 'object' && service.price && (
                      <span className="text-sm font-semibold" style={{ color: textColors.heading }}>{service.price}</span>
                    )}
                  </div>
                  {typeof service === 'object' && service.description && (
                    <p className="text-xs" style={{ color: textColors.paragraph }}>
                      {service.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'portfolio':
        // Check new structured portfolio first, then fallback to old format
        const structuredPortfolio = Array.isArray(structured.portfolio) ? structured.portfolio : [];
        const portfolio = structuredPortfolio.length > 0 
          ? structuredPortfolio 
          : (normalized.portfolio && normalized.portfolio.length > 0
              ? normalized.portfolio
              : Array.from({ length: 4 }).map(() => ({ image: '', title: '', description: '' })));
        return (
          <div key="portfolio" className="mb-6">
            {/* <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Portfolio" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('portfolio', 'Portfolio')}
              </h3>
            </div> */}
            <div className="grid grid-cols-2 gap-3">
              {portfolio.slice(0, 4).map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-24 object-cover" />
                  ) : (
                    <div className="w-full h-24 bg-gray-200 flex items-center justify-center text-gray-500">
                      <span className="text-sm">No Image</span>
                    </div>)
                  }
                  <div className="p-2">
                    <h4 className="font-medium text-sm" style={{ color: textColors.heading }}>
                      {item.title || `Project ${index + 1}`}
                    </h4>
                    {item.description && (
                      <p className="text-xs mt-1" style={{ color: textColors.paragraph }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'achievements':
        const achievements = normalized.achievements && normalized.achievements.length > 0
          ? normalized.achievements
          : [];
        return achievements.length > 0 ? (
          <div key="achievements" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Achievements" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('achievements', 'Achievements')}
              </h3>
            </div>
            <ul className="text-sm space-y-1" style={{ color: textColors.paragraph }}>
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <span className="w-1 h-1 bg-current rounded-full"></span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null;

      case 'clients':
        const clients = Array.isArray(normalized.clients) && normalized.clients.length > 0
          ? normalized.clients
          : Array.from({ length: 6 }).map(() => '');
        return (
          <div key="clients" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Clients" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Clients</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {clients.slice(0, 6).map((client, index) => (
                client ? (
                  <img key={index} src={client} alt={`Client ${index + 1}`} className="w-full h-12 object-cover rounded bg-white" />
                ) : (
                  <div key={index} className="w-full h-12 rounded bg-white/70" />
                )
              ))}
            </div>
          </div>
        );

      case 'team':
        const team = Array.isArray(normalized.team) && normalized.team.length > 0
          ? normalized.team
          : Array.from({ length: 3 }).map(() => ({ name: 'Team name', role: 'Team role', photo: '' }));
        return (
          <div key="team" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Team" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('team', 'Team')}
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {team.slice(0, 3).map((member, index) => (
                <div key={index} className="flex items-center flex-col space-y-3 mt-4 mb-6">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-16 h-16 object-cover rounded-full" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-white/60" />
                  )}       
                    <div className="space-y-0.5 text-center">
                    <p className="text-sm font-medium" style={{ color: textColors.heading }}>{member.name}</p>
                    <p className="text-xs" style={{ color: textColors.paragraph }}>{member.role}</p>
                    </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        const showPhone = normalized.phone && isVisible('phone', hiddenFields);
        const showEmail = normalized.email && isVisible('email', hiddenFields);
        const showWebsite = normalized.website && isVisible('website', hiddenFields);
        const showAddress = normalized.address && isVisible('address', hiddenFields);
        if (!showPhone && !showEmail && !showWebsite && !showAddress) return null;
        return (
          <div key="contact" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Contact" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Contact</h3>
            </div>
            <div className="space-y-2 text-sm" style={{ color: textColors.paragraph }}>
              {showPhone && (
                <p className="flex items-center space-x-2">
                  <span>📞</span>
                  <span>{normalized.phone}</span>
                </p>
              )}
              {showEmail && (
                <p className="flex items-center space-x-2">
                  <span>✉️</span>
                  <span>{normalized.email}</span>
                </p>
              )}
              {showWebsite && (
                <p className="flex items-center space-x-2">
                  <span>🌐</span>
                  <span>{normalized.website}</span>
                </p>
              )}
              {showAddress && (
                <p className="flex items-center space-x-2">
                  <span>📍</span>
                  <span>{normalized.address}</span>
                </p>
              )}
            </div>
          </div>
        );

      case 'social':
        const socialLinks = social || {};
        const hasSocialLinks = Object.values(socialLinks).some(link => link && String(link).trim() !== '');
        if (!hasSocialLinks) return null;
        const pill = (label, href, bg, text) => (
          <a href={href} target="_blank" rel="noreferrer" className={`px-3 py-1.5 rounded-full text-xs font-medium ${bg} ${text}`}>
            {label}
          </a>
        );
        return (
          <div key="social" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Social" className="h-7 w-7" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Social</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {socialLinks.instagram && pill('Instagram', socialLinks.instagram, 'bg-pink-600/10 border border-pink-600/30', 'text-pink-700')}
              {socialLinks.linkedin && pill('LinkedIn', socialLinks.linkedin, 'bg-blue-600/10 border border-blue-600/30', 'text-blue-700')}
              {socialLinks.facebook && pill('Facebook', socialLinks.facebook, 'bg-blue-500/10 border border-blue-500/30', 'text-blue-600')}
              {socialLinks.youtube && pill('YouTube', socialLinks.youtube, 'bg-red-600/10 border border-red-600/30', 'text-red-700')}
              {socialLinks.twitter && pill('Twitter', socialLinks.twitter, 'bg-sky-500/10 border border-sky-500/30', 'text-sky-600')}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div 
      className="rounded-xl shadow-lg max-w-sm mx-auto relative overflow-hidden border border-gray-200"
      style={{
        backgroundImage: normalized.backgroundImage ? `url(${normalized.backgroundImage})` : (customisations.backgroundImage ? `url(${customisations.backgroundImage})` : undefined),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Top cover */}
      <div className="relative h-60 w-full">
        {normalized.coverImage ? (
          <img src={normalized.coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-200 to-indigo-300" />
        )}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Header card */}
      <div className="px-5">
        <div className="rounded-2xl p-4 relative -mt-[4.25rem]">
          <div className="mb-2 flex justify-center">
            <div className="relative">
              {normalized.profilePic ? (
                <img src={normalized.profilePic} alt={normalized.name} className="w-24 h-24 rounded-full object-cover border-2 border-white relative z-10" />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-white shadow bg-gray-200 relative z-10" />
              )}
              {/* Ripple animation circles */}
              <div className="absolute inset-0 rounded-full border-2 border-white/50 animate-ping" style={{ animationDuration: '2s', animationTimingFunction: 'ease-out', animationDelay: '2s' }}></div>
              <div className="absolute inset-0 rounded-full border-2 border-white/40 animate-ping" style={{ animationDuration: '2s',animationTimingFunction: 'ease-out', animationDelay: '2.5s' }}></div>
              <div className="absolute inset-0 rounded-full border-2 border-white/30 animate-ping" style={{ animationDuration: '2s',animationTimingFunction: 'ease-out', animationDelay: '3s' }}></div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold" style={{ color: textColors.heading }}>{normalized.company || 'Company Name'}</div>
            <div className="text-[12px]" style={{ color: textColors.paragraph }}>{normalized.tagline || 'since 2012'}</div>
          </div>
        </div>
      </div>

      {/* Body sections in desired layout */}
      <div className="px-5 pb-4 space-y-6">
        {/* About */}
        {shouldShowSection('about') && renderSection('about')}
        {/* About icons row (new API) */}
        {shouldShowSection('about') && Array.isArray(normalized.aboutIcons) && normalized.aboutIcons.length > 0 && (
          <div className="grid grid-cols-4 gap-3">
            {normalized.aboutIcons.slice(0, 8).map((it, idx) => (
              <div key={`about-icon-${idx}`} className="flex flex-col items-center text-center">
                {it.icon ? (
                  <img src={it.icon} alt={it.label || `icon-${idx}`} className="w-10 h-10 object-contain rounded-full  bg-white/70" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-white/50" />
                )}
                {it.label && (
                  <div className="mt-1 text-[10px] text-gray-600 truncate w-full">{it.label}</div>
                )}
              </div>
            ))}
          </div>
        )}


        {/* Achievements grid (use portfolio as visual grid) */}
        {shouldShowSection('achievements') && (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            {getSectionIcon('achievements') && <img src={getSectionIcon('achievements')} alt="Achievements" className="h-7 w-7" />}
            <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
              {getSectionHeading('achievements', 'Achievements')}
            </h3>
          </div>
          {/* Visual grid (work/portfolio) */}
          {/* Prefer new structured achievements grid if provided */}
          {Array.isArray(normalized.achievementsGrid) && normalized.achievementsGrid.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 mb-3">
              {normalized.achievementsGrid.slice(0, 6).map((item, index) => (
                <div key={`ach-${index}`} className="relative">
                  {item.image ? (
                    <>
                    <img src={item.image} alt={item.title || `ach-${index}`} className="w-full aspect-square object-cover rounded" />
                    <p className="text-sm font-medium py-1 px-2">{item.title}</p>
                    </>
                  ) : (
                    <div className="w-full h-24 bg-white/60 rounded" />
                  )}
                </div>
              ))}
            </div>
          ) : (
            renderSection('portfolio')
          )}
          {/* Textual achievements list if provided */}
          {renderSection('achievements')}
        </div>
        )}        
        
        
        {/* Services (icons/points row under About) */}
        {renderSection('services')}


        {/* Primary CTA (if provided) */}
        {/* Primary CTA (always shown with fallback) */}
        {/* {shouldShowSection('primaryCTA') && (
          <a href={normalized.primaryCtaLink || '#'} target="_blank" rel="noreferrer" className="block">
            <div className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white text-sm font-medium flex items-center justify-center">
              {normalized.primaryCtaText || 'Book your Appointment'}
            </div>
          </a>
        )} */}

        {/* Clients row + gallery */}
        {shouldShowSection('clients') && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            {getSectionIcon('clients') && <img src={getSectionIcon('clients')} alt="Clients" className="h-7 w-7" />}
            <h3 className="text-xl font-semibold" style={{ color: textColors.heading }}>
              {getSectionHeading('clients', 'Our Clients')}
            </h3>
          </div>
          {Array.isArray(normalized.clientsLogos) && normalized.clientsLogos.length > 0 ? (
            <div className="flex gap-3 items-center overflow-x-auto scrollbar-hide">
              {normalized.clientsLogos.slice(0, 8).map((logo, idx) => (
                <img key={`logo-${idx}`} src={logo} alt={`client-${idx}`} className="h-24 w-24 object-contain bg-white/80 rounded p-1" />
              ))}
            </div>
          ) : null}
          {/* {Array.isArray(normalized.clientsGallery) && normalized.clientsGallery.length > 0 ? (
            <div className="grid grid-cols-4 gap-2">
              {normalized.clientsGallery.slice(0, 8).map((img, idx) => (
                <img key={`gal-${idx}`} src={img} alt={`client-gal-${idx}`} className="w-full h-16 object-cover rounded" />
              ))}
            </div>
          ) : renderSection('clients')} */}
        </div>
        )}

        {/* Affiliation section (use about/extraContent image if exists) */}
        {shouldShowSection('affiliation') && (normalized.affiliationText || normalized.affiliationImage) && (
          <div>
            <div className="flex items-center space-x-2 mb-2">
              {getSectionIcon('affiliation') && <img src={getSectionIcon('affiliation')} alt="Affiliation" className="h-7 w-7" />}
              <div className="text-lg font-semibold" style={{ color: textColors.heading }}>Affiliation & potential</div>
            </div>
            {normalized.affiliationText && (
              <p className="text-xs leading-[1.25]" style={{ color: textColors.paragraph }}>{normalized.affiliationText}</p>
            )}
            {normalized.affiliationImage && (
              <img src={normalized.affiliationImage} alt="Affiliation" className="w-full h-32 object-cover rounded mt-3" />
            )}
            
          </div>
        )}

        {/* Social - always render with placeholders */}
        {shouldShowSection('socialLinks') && (
        <div>
          <div className="flex items-center space-x-2 mb-2">
            {getSectionIcon('socialLinks') && <img src={getSectionIcon('socialLinks')} alt="Social" className="h-7 w-7" />}
            <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
              {getSectionHeading('socialLinks', 'Follow Me')}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['instagram','linkedin','facebook','youtube'].map((key) => (
              <a key={key} href={(normalized.social && normalized.social[key]) || '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full text-sm font-medium bg-white/80 border flex items-center justify-start hover:bg-[#ffffff3d] duration-300">
                {/* <img src={`/social-icons/${key}.svg`} alt={key} className="w-4 h-4 mr-2" /> */}
                {key === 'instagram' && <InstagramIcon className="w-4 h-4 mr-2" />}
                {key === 'linkedin' && <LinkedinIcon className="w-4 h-4 mr-2" />}
                {key === 'facebook' && <FacebookIcon className="w-4 h-4 mr-2" />}
                {key === 'youtube' && <YoutubeIcon className="w-4 h-4 mr-2" />}
                <span>{key.charAt(0).toUpperCase()+key.slice(1)}</span>
              </a>
            ))}
          </div>
        </div>
        )}

        {/* Contact cards - always render with placeholders */}
        {shouldShowSection('contact') && (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {getSectionIcon('contact') && <img src={getSectionIcon('contact')} alt="Contact" className="h-7 w-7" />}
            <div className="text-xl font-semibold" style={{ color: textColors.heading }}>
              {getSectionHeading('contact', 'Contact us')}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a href={`mailto:${normalized.email}`} className="px-3 py-2 rounded-lg bg-white/30 border text-xs flex items-center justify-start hover:bg-blue-300 transition-colors duration-300">
              <span className="text-gray-800"><Mail className="w-4 h-4 mr-2" /></span>
              <span className="text-gray-800">Email</span>
            </a>
            <a href={`tel:${normalized.phone}`} className="px-3 py-2 rounded-lg bg-white/30 border text-xs flex items-center justify-start hover:bg-blue-300 transition-colors duration-300">
              <span className="text-gray-600"><Phone className="w-4 h-4 mr-2" /></span>
              <span className="text-gray-800">Phone</span>
            </a>
            <a href={normalized.website} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-lg bg-white/30 border text-xs flex items-center justify-start hover:bg-blue-300 transition-colors duration-300">
              <span className="text-gray-600"><Globe className="w-4 h-4 mr-2" /></span>
              <span className="text-gray-800">Website</span>
            </a>
            <div className="px-3 py-2 rounded-lg bg-white/30 border text-xs flex items-center justify-start">
              <span className="text-gray-600"><MapPinIcon className="w-4 h-4 mr-2" /></span>
              <span className="text-gray-800 truncate max-w-[8rem]">Address</span>
            </div>
          </div>
        </div>
        )}

        {/* Office / Directions */}
        {/* Visit our Office - always render */}
        {shouldShowSection('visitOffice') && (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {getSectionIcon('visitOffice') && <img src={getSectionIcon('visitOffice')} alt="Visit Office" className="h-7 w-7" />}
            <div className="text-base font-semibold" style={{ color: textColors.heading }}>Visit Our Office</div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {/* <div className="px-3 py-2 rounded border bg-white text-xs text-gray-600 truncate">{normalized.officeAddress || 'Visit our office'}</div> */}
            <a href={normalized.directionsLink || '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg border border-blue-700 bg-white text-sm text-blue-700 text-center hover:bg-blue-700 hover:text-white transition-colors duration-300">Get Directions</a>
          </div>
        </div>
        )}

        {/* App download */}
        {/* App links - always render */}
        {shouldShowSection('appLinks') && (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            {getSectionIcon('appLinks') && <img src={getSectionIcon('appLinks')} alt="App Links" className="h-7 w-7" />}
            <div className="text-base font-semibold" style={{ color: textColors.heading }}>Download Our App</div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <a href={normalized.appStoreUrl || '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg border border-blue-700 bg-white text-sm text-blue-700 text-center hover:bg-blue-700 hover:text-white transition-colors duration-300">App Store</a>
            <a href={normalized.playStoreUrl || '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg border border-blue-700 bg-white text-sm text-blue-700 text-center hover:bg-blue-700 hover:text-white transition-colors duration-300">Play Store</a>
          </div>
        </div>
        )}

        {/* Founder */}
        {/* Founder - always render */}
        {shouldShowSection('founder') && (
        <div className="">
          {/* <div className="flex items-center space-x-2">
            {getSectionIcon('founder') && <img src={getSectionIcon('founder')} alt="Founder" className="h-7 w-7" />}
            <div className="text-lg mb-4 font-semibold" style={{ color: textColors.heading }}>Founder</div>
          </div> */}
          <div className="flex items-center space-x-3">
            {normalized.founderPhoto ? (
              <img src={normalized.founderPhoto} alt={normalized.founderName} className="w-24 h-24 rounded-full object-cover" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-200" />
            )}
            <div>
              <div className="text-xl font-medium" style={{ color: textColors.heading }}>{normalized.founderName || 'Founder name'}</div>
              <div className="text-[12px]" style={{ color: textColors.paragraph }}>{normalized.founderTitle || 'Post of Founder'} · {normalized.company || 'Company name'}</div>
            </div>
          </div>
          <p className="text-sm font-medium mt-4" style={{ color: textColors.heading }}>Founder Message</p>
          <p className="text-xs leading-5" style={{ color: textColors.paragraph }}>{normalized.founderMessage || 'Founder message placeholder...'}</p>
        </div>
        )}

        {/* Team */}
        {renderSection('team')}

        {/* YouTube Video Section */}
        {normalized.youtubeVideoUrl && getYouTubeVideoId(normalized.youtubeVideoUrl) && (
          <div className="mt-4 rounded-xl overflow-hidden pb-4">
            <div className="">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                  src={`https://www.youtube.com/embed/${getYouTubeVideoId(normalized.youtubeVideoUrl)}`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* Call to Action Section */}
        {(normalized.ctaTitle || normalized.ctaSubtitle) && (
          <div className="rounded-xl overflow-hidden">
            <div className="pb-4 px-6">
              {normalized.ctaTitle && (
                <p className="text-lg font-medium italic text-center mb-1" style={{ color: textColors.heading }}>{normalized.ctaTitle}</p>
              )}
              {normalized.ctaSubtitle && (
                <p className="text-5xl font-bold leading-[1.1] text-center" style={{ color: textColors.paragraph }}>{normalized.ctaSubtitle}</p>
              )}
            </div>
          </div>
        )}

        {/* Static Business Growth Section */}
        <div className='mt-4 rounded-xl overflow-hidden'>
          <div className='space-y-2 bg-white py-4 px-6'>
            <p className='text-[#1D40B0] text-lg font-medium italic'>Ready to Grow Your Business?</p>
            <p className='text-sm text-black leading-[1.25]'>Get a free digital marketing consultation and discover how we can help accelerate your growth.</p>
            <button onClick={handleOpenAppointment} className="text-white font-semibold bg-black text-center rounded-full px-4 py-1 inline-block w-full mb-2">Book Appointment</button>
            <p className='text-xs text-black/80 text-center leading-[1.25] border-t border-black/40 pt-2'>Thank you for your interest! We'll contact you within 24 hours to discuss your digital marketing goals.</p>
          </div>
          <div className='px-6 py-4' style={{background: 'linear-gradient(to bottom, #1F42B1, #397EF1)'}}>
            <a href={`${normalized.website || '#'}`} className='text-blue-600 font-semibold bg-white text-center rounded-lg px-4 py-2 inline-block w-full mb-2'>
              Visit Website
            </a>
            <a href={`mailto:${normalized.email || '#'}`} className='text-white font-semibold bg-[#ffffff38] border-2 border-white text-center rounded-lg px-4 py-1 inline-block w-full mb-2'>
              Urgent ? Call Now
            </a>
            <button 
              onClick={handleSaveCard}
              disabled={saving || (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin')}
              className={`text-white font-semibold border text-center rounded-lg px-4 py-1 inline-block w-full mb-2 transition-colors ${
                (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin')
                  ? 'bg-gray-400 border-gray-400 cursor-not-allowed'
                  : isCardSaved 
                    ? 'bg-green-600 border-green-600 hover:bg-green-700' 
                    : 'bg-[#ffffff38] border-white hover:bg-[#ffffff50]'
              } ${saving ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className='flex items-center justify-center gap-2'>
                {saving ? (
                  <Loader2 className='h-4 w-4 animate-spin' />
                ) : isCardSaved ? (
                  <Check className='h-4 w-4' />
                ) : (
                  <Heart className='h-4 w-4' />
                )}
                <span>
                  {saving ? (isCardSaved ? 'Removing...' : 'Saving...') : 
                   (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin') ? 'Admin' :
                   isCardSaved ? 'Remove' : 'Save Contact'}
                </span>
              </div>
            </button>
          </div>
        </div>

        {isAppointmentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl w-[90%] max-w-sm p-5 relative">
              <button className="absolute top-3 right-3 text-gray-500" onClick={() => setIsAppointmentOpen(false)} aria-label="Close">
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-semibold mb-3">Book Appointment</h3>
              {!effectiveCardId ? (
                <div className="text-center py-4">
                  <p className="text-gray-600 mb-4">This card is in preview mode. Please save the card first to enable appointment booking.</p>
                  <button onClick={() => setIsAppointmentOpen(false)} className="px-4 py-2 bg-gray-600 text-white rounded-lg">
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitAppointment} className="space-y-3">
                <div>
                  <label className="block text-sm mb-1">Name</label>
                  <input value={apptName} onChange={(e) => setApptName(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Email</label>
                  <input type="email" value={apptEmail} onChange={(e) => setApptEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Phone</label>
                  <input value={apptPhone} onChange={(e) => setApptPhone(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="+91 90000 00000" />
                </div>
                <div>
                  <label className="block text-sm mb-1">Message</label>
                  <textarea value={apptMessage} onChange={(e) => setApptMessage(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm" rows={3} placeholder="Tell us briefly about your requirement" />
                </div>
                <button type="submit" disabled={submitting} className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm font-medium disabled:opacity-60">
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </form>
              )}
            </div>
          </div>
        )}

        {/* User Authentication Modal */}
        <UserAuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          cardId={cardId}
        />

        {/* Admin Notification Modal */}
        <AdminNotificationModal
          isOpen={showAdminModal}
          onClose={() => setShowAdminModal(false)}
        />

        {/* Unsave Confirmation Modal */}
        <UnsaveConfirmModal
          isOpen={showUnsaveModal}
          onClose={() => setShowUnsaveModal(false)}
          onConfirm={handleUnsaveConfirm}
          cardTitle={normalized.company || 'Business Card'}
        />
      </div>
    </div>
  );
};

export default CustomisedCardRenderer;
