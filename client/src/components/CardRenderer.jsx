import React from 'react';
import MakeupArtistCard from './cards/MakeupArtistCard';
import InteriorDesignerCard from './cards/InteriorDesignerCard';
import TravelAgentCard from './cards/TravelAgentCard';
import EcommerceCard from './cards/EcommerceCard';
import CustomisedCardRenderer from './CustomisedCardRenderer';

const CardRenderer = ({ cardData, category, template, hiddenFields = [], customisations = {} }) => {
  // Debug logging
  console.log('CardRenderer props:', {
    cardData,
    category,
    template,
    hiddenFields,
    customisations
  });
  
  // Check for problematic data types
  if (cardData) {
    Object.entries(cardData).forEach(([key, value]) => {
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        console.log(`Warning: Field '${key}' is an object:`, value);
      }
    });
  }

  if (!cardData || !category) {
    console.log('CardRenderer: Missing cardData or category');
    return (
      <div className="bg-gray-100 p-8 rounded-lg text-center text-gray-500">
        <p>No card data available</p>
        <p className="text-sm mt-2">CardData: {JSON.stringify(cardData)}</p>
        <p className="text-sm">Category: {JSON.stringify(category)}</p>
      </div>
    );
  }

  // Ensure we have valid data
  const safeCardData = cardData || {};
  const safeCategory = category || { categoryId: 'unknown', categoryName: 'Unknown' };
  const safeHiddenFields = hiddenFields || [];
  const safeCustomisations = customisations || {};

  // Check if customised card should be used
  // Temporarily disabled - all cards will render as static cards
  // TODO: Implement proper custom card logic later
  const hasCustomisations = false; // Disabled for now
  
  // Debug: Log customization detection
  console.log('CardRenderer - Customizations:', safeCustomisations);
  console.log('CardRenderer - Has customizations:', hasCustomisations);
  
  // Debug: Check each customization condition
  const customizationChecks = {
    coverImage: !!safeCustomisations.coverImage,
    backgroundImage: !!safeCustomisations.backgroundImage,
    sectionIcons: !!safeCustomisations.sectionIcons,
    textColors: !!(safeCustomisations.textColors && Object.keys(safeCustomisations.textColors).length > 0),
    sectionOrder: !!(safeCustomisations.sectionOrder && safeCustomisations.sectionOrder.length > 0),
    sectionVisibility: !!(safeCustomisations.sectionVisibility && Object.keys(safeCustomisations.sectionVisibility).length > 0),
    typography: !!(safeCustomisations.typography && Object.keys(safeCustomisations.typography).length > 0),
    background: !!(safeCustomisations.background && safeCustomisations.background !== '#ffffff'),
    icons: !!(safeCustomisations.icons && safeCustomisations.icons !== 'modern'),
    extraSections: !!(safeCustomisations.extraSections && safeCustomisations.extraSections.length > 0),
    layout: !!(safeCustomisations.layout && safeCustomisations.layout !== 'default' && safeCustomisations.layout !== 'vertical')
  };
  console.log('CardRenderer - Customization checks:', customizationChecks);

  // Render the appropriate card component based on category
  const renderCardByCategory = () => {
    // Use customised card renderer if customisations are present
    if (hasCustomisations) {
      return <CustomisedCardRenderer cardData={safeCardData} hiddenFields={safeHiddenFields} customisations={safeCustomisations} />;
    }

    // Otherwise use the standard card components
    switch (safeCategory.categoryId) {
      case 'makeup-artist':
        return <MakeupArtistCard cardData={safeCardData} hiddenFields={safeHiddenFields} customisations={safeCustomisations} />;
      case 'interior-designer':
        return <InteriorDesignerCard cardData={safeCardData} hiddenFields={safeHiddenFields} customisations={safeCustomisations} />;
      case 'travel-agent':
        return <TravelAgentCard cardData={safeCardData} hiddenFields={safeHiddenFields} customisations={safeCustomisations} />;
      case 'ecommerce':
      case 'local-shops':
        return <EcommerceCard cardData={safeCardData} hiddenFields={safeHiddenFields} customisations={safeCustomisations} />;
      default:
        // Fallback to a generic card
        return (
          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 shadow-lg max-w-sm mx-auto">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {safeCardData.name || 'Name'}
              </h3>
              <p className="text-sm text-gray-600">
                {safeCategory.categoryName} - {safeCardData.email || 'Not provided'}
              </p>
            </div>
          </div>
        );
    }
  };

  try {
    return renderCardByCategory();
  } catch (error) {
    console.error('Error rendering card:', error);
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        <p className="font-semibold">Error rendering card</p>
        <p className="text-sm mt-1">{error.message}</p>
        <details className="mt-2">
          <summary className="cursor-pointer text-sm">Show details</summary>
          <pre className="text-xs mt-1 overflow-auto">{JSON.stringify(cardData, null, 2)}</pre>
        </details>
      </div>
    );
  }
};

export default CardRenderer;
