import React from 'react';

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

const CustomisedCardRenderer = ({ cardData, hiddenFields = [], customisations = {} }) => {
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

  // Get section icon
  const getSectionIcon = (sectionId) => {
    return customisations.sectionIcons?.[sectionId] || null;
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

    const teamVal = cardData?.team ?? cardData?.teamMembers ?? [];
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
              {sectionIcon && <img src={sectionIcon} alt="About" className="h-5 w-5" />}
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
              {sectionIcon && <img src={sectionIcon} alt="Services" className="h-5 w-5" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('services', 'Services')}
              </h3>
            </div>
            <div className="space-y-3">
              {services.map((service, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm" style={{ color: textColors.heading }}>
                      {typeof service === 'string' ? service : service.name || `Service ${index + 1}`}
                    </h4>
                    {typeof service === 'object' && service.price && (
                      <span className="text-sm font-semibold text-green-600">{service.price}</span>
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
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Portfolio" className="h-5 w-5" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>
                {getSectionHeading('portfolio', 'Portfolio')}
              </h3>
            </div>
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
              {sectionIcon && <img src={sectionIcon} alt="Achievements" className="h-5 w-5" />}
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
              {sectionIcon && <img src={sectionIcon} alt="Clients" className="h-5 w-5" />}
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
              {sectionIcon && <img src={sectionIcon} alt="Team" className="h-5 w-5" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Team</h3>
            </div>
            <div className="space-y-2">
              {team.slice(0, 3).map((member, index) => (
                <div key={index} className="flex items-center space-x-3">
                  {member.photo ? (
                    <img src={member.photo} alt={member.name} className="w-10 h-10 object-cover rounded-full" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-white/60" />
                  )}
                  <div>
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
              {sectionIcon && <img src={sectionIcon} alt="Contact" className="h-5 w-5" />}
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
        const social = cardData.social || {};
        const hasSocialLinks = Object.values(social).some(link => link && link.trim() !== '');
        return hasSocialLinks ? (
          <div key="social" className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              {sectionIcon && <img src={sectionIcon} alt="Social" className="h-5 w-5" />}
              <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Social</h3>
            </div>
            <div className="flex space-x-3">
              {social.facebook && (
                <a href={social.facebook} className="text-blue-600 hover:text-blue-800">
                  <span className="text-lg">📘</span>
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} className="text-pink-600 hover:text-pink-800">
                  <span className="text-lg">📷</span>
                </a>
              )}
              {social.linkedin && (
                <a href={social.linkedin} className="text-blue-700 hover:text-blue-900">
                  <span className="text-lg">💼</span>
                </a>
              )}
              {social.twitter && (
                <a href={social.twitter} className="text-blue-400 hover:text-blue-600">
                  <span className="text-lg">🐦</span>
                </a>
              )}
            </div>
          </div>
        ) : null;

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
      <div className="relative h-36 w-full">
        {normalized.coverImage ? (
          <img src={normalized.coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-200 to-indigo-300" />
        )}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Header card */}
      <div className="px-5 -mt-10">
        <div className="bg-white/85 backdrop-blur rounded-2xl p-4 shadow border border-white">
          <div className="-mt-12 mb-2 flex justify-center">
            {normalized.profilePic ? (
              <img src={normalized.profilePic} alt={normalized.name} className="w-20 h-20 rounded-full object-cover border-4 border-white shadow" />
            ) : (
              <div className="w-20 h-20 rounded-full border-4 border-white shadow bg-gray-200" />
            )}
          </div>
          <div className="text-center">
            <div className="text-base font-semibold" style={{ color: textColors.heading }}>{normalized.company || 'Company Name'}</div>
            <div className="text-[11px] text-gray-500">{normalized.tagline || 'since 2012'}</div>
          </div>
        </div>
      </div>

      {/* Body sections in desired layout */}
      <div className="px-5 py-5 space-y-6">
        {/* About */}
        {shouldShowSection('about') && renderSection('about')}
        {/* About icons row (new API) */}
        {shouldShowSection('about') && Array.isArray(normalized.aboutIcons) && normalized.aboutIcons.length > 0 && (
          <div className="grid grid-cols-4 gap-3">
            {normalized.aboutIcons.slice(0, 8).map((it, idx) => (
              <div key={`about-icon-${idx}`} className="flex flex-col items-center text-center">
                {it.icon ? (
                  <img src={it.icon} alt={it.label || `icon-${idx}`} className="w-10 h-10 object-contain rounded-full bg-white/70" />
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

        {/* Services (icons/points row under About) */}
        {renderSection('services')}

        {/* Achievements grid (use portfolio as visual grid) */}
        {shouldShowSection('achievements') && (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <h3 className="text-lg font-semibold" style={{ color: textColors.heading }}>Achievements</h3>
          </div>
          {/* Visual grid (work/portfolio) */}
          {/* Prefer new structured achievements grid if provided */}
          {Array.isArray(normalized.achievementsGrid) && normalized.achievementsGrid.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 mb-3">
              {normalized.achievementsGrid.slice(0, 6).map((item, index) => (
                <div key={`ach-${index}`} className="relative">
                  {item.image ? (
                    <img src={item.image} alt={item.title || `ach-${index}`} className="w-full h-24 object-cover rounded" />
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

        {/* Primary CTA (if provided) */}
        {/* Primary CTA (always shown with fallback) */}
        {shouldShowSection('primaryCTA') && (
          <a href={normalized.primaryCtaLink || '#'} target="_blank" rel="noreferrer" className="block">
            <div className="h-10 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-white text-sm font-medium flex items-center justify-center">
              {normalized.primaryCtaText || 'Book your Appointment'}
            </div>
          </a>
        )}

        {/* Clients row + gallery */}
        {shouldShowSection('clients') && (
        <div className="space-y-3">
          <div className="text-sm font-semibold" style={{ color: textColors.heading }}>Our Clients</div>
          {Array.isArray(normalized.clientsLogos) && normalized.clientsLogos.length > 0 ? (
            <div className="flex flex-wrap gap-3 items-center">
              {normalized.clientsLogos.slice(0, 8).map((logo, idx) => (
                <img key={`logo-${idx}`} src={logo} alt={`client-${idx}`} className="h-6 object-contain bg-white/80 rounded p-1" />
              ))}
            </div>
          ) : null}
          {Array.isArray(normalized.clientsGallery) && normalized.clientsGallery.length > 0 ? (
            <div className="grid grid-cols-4 gap-2">
              {normalized.clientsGallery.slice(0, 8).map((img, idx) => (
                <img key={`gal-${idx}`} src={img} alt={`client-gal-${idx}`} className="w-full h-16 object-cover rounded" />
              ))}
            </div>
          ) : renderSection('clients')}
        </div>
        )}

        {/* Affiliation section (use about/extraContent image if exists) */}
        {shouldShowSection('affiliation') && (normalized.affiliationText || normalized.affiliationImage) && (
          <div>
            <div className="text-sm font-semibold mb-2" style={{ color: textColors.heading }}>Affiliation & potential</div>
            {normalized.affiliationImage && (
              <img src={normalized.affiliationImage} alt="Affiliation" className="w-full h-20 object-cover rounded mb-2" />
            )}
            {normalized.affiliationText && (
              <p className="text-xs leading-5" style={{ color: textColors.paragraph }}>{normalized.affiliationText}</p>
            )}
          </div>
        )}

        {/* Social - always render with placeholders */}
        {shouldShowSection('socialLinks') && (
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-sm font-semibold" style={{ color: textColors.heading }}>Follow Me</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['instagram','linkedin','facebook','youtube'].map((key) => (
              <a key={key} href={(normalized.social && normalized.social[key]) || '#'} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 border">
                {key.charAt(0).toUpperCase()+key.slice(1)}
              </a>
            ))}
          </div>
        </div>
        )}

        {/* Contact cards - always render with placeholders */}
        {shouldShowSection('contact') && (
        <div className="space-y-2">
          <div className="text-sm font-semibold" style={{ color: textColors.heading }}>Contact us</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="px-3 py-2 rounded bg-white/85 border text-xs flex items-center justify-between">
              <span className="text-gray-600">Email</span>
              <span className="text-gray-800">{normalized.email || 'email@example.com'}</span>
            </div>
            <div className="px-3 py-2 rounded bg-white/85 border text-xs flex items-center justify-between">
              <span className="text-gray-600">Call</span>
              <span className="text-gray-800">{normalized.phone || '+91 9000000000'}</span>
            </div>
            <div className="px-3 py-2 rounded bg-white/85 border text-xs flex items-center justify-between">
              <span className="text-gray-600">Website</span>
              <span className="text-gray-800">{normalized.website || 'example.com'}</span>
            </div>
            <div className="px-3 py-2 rounded bg-white/85 border text-xs flex items-center justify-between">
              <span className="text-gray-600">Location</span>
              <span className="text-gray-800 truncate max-w-[8rem]">{normalized.address || 'City, Country'}</span>
            </div>
          </div>
        </div>
        )}

        {/* Office / Directions */}
        {/* Visit our Office - always render */}
        {shouldShowSection('visitOffice') && (
        <div className="space-y-2">
          <div className="text-sm font-semibold" style={{ color: textColors.heading }}>Visit Our Office</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="px-3 py-2 rounded border bg-white text-xs text-gray-600 truncate">{normalized.officeAddress || 'Visit our office'}</div>
            <a href={normalized.directionsLink || '#'} target="_blank" rel="noreferrer" className="px-3 py-2 rounded border bg-white text-xs text-blue-600 text-center">Get Directions</a>
          </div>
        </div>
        )}

        {/* App download */}
        {/* App links - always render */}
        {shouldShowSection('appLinks') && (
        <div className="space-y-2">
          <div className="text-sm font-semibold" style={{ color: textColors.heading }}>Download Our App</div>
          <div className="grid grid-cols-2 gap-2">
            <a href={normalized.appStoreUrl || '#'} target="_blank" rel="noreferrer" className="px-3 py-2 rounded border bg-white text-xs text-gray-700 text-center">App Store</a>
            <a href={normalized.playStoreUrl || '#'} target="_blank" rel="noreferrer" className="px-3 py-2 rounded border bg-white text-xs text-gray-700 text-center">Play Store</a>
          </div>
        </div>
        )}

        {/* Founder */}
        {/* Founder - always render */}
        {shouldShowSection('founder') && (
        <div className="space-y-3">
          <div className="text-sm font-semibold" style={{ color: textColors.heading }}>Founder</div>
          <div className="flex items-center space-x-3">
            {normalized.founderPhoto ? (
              <img src={normalized.founderPhoto} alt={normalized.founderName} className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200" />
            )}
            <div>
              <div className="text-sm font-medium" style={{ color: textColors.heading }}>{normalized.founderName || 'Founder name'}</div>
              <div className="text-[11px] text-gray-500">{normalized.founderTitle || 'Post of Founder'} · {normalized.company || 'Company name'}</div>
            </div>
          </div>
          <p className="text-xs leading-5" style={{ color: textColors.paragraph }}>{normalized.founderMessage || 'Founder message placeholder...'}</p>
        </div>
        )}

        {/* Team */}
        {renderSection('team')}

        {/* Final CTAs */}
        {/* Final CTAs - always render with sensible defaults */}
        {shouldShowSection('finalCTA') && (
        <div className="space-y-2">
          <a href={normalized.cta1Link || '#'} target="_blank" rel="noreferrer" className="block">
            <div className="px-4 py-3 rounded-lg bg-blue-600 text-white text-sm font-medium text-center">{normalized.cta1Text || 'Start Your Growth Journey'}</div>
          </a>
          <a href={normalized.cta2Link || '#'} target="_blank" rel="noreferrer" className="block">
            <div className="px-4 py-3 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium text-center border border-blue-200">{normalized.cta2Text || 'Free Strategy Call'}</div>
          </a>
          <a href={normalized.cta3Link || '#'} target="_blank" rel="noreferrer" className="block">
            <div className="px-4 py-3 rounded-lg bg-white text-gray-700 text-sm font-medium text-center border">{normalized.cta3Text || 'Save Contact'}</div>
          </a>
        </div>
        )}
      </div>
    </div>
  );
};

export default CustomisedCardRenderer;
