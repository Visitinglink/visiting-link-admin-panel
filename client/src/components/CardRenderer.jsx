import React from 'react';
import BusinessCard from './cards/BusinessCard';
import HealthcareCard from './cards/HealthcareCard';
import LawyerCard from './cards/LawyerCard';
import ArtistCard from './cards/ArtistCard';
import MakeupArtistCard from './cards/MakeupArtistCard';

const CardRenderer = ({ cardData, category, template, hiddenFields = [] }) => {
  // Debug logging
  // console.log('CardRenderer props:', {
  //   cardData,
  //   category,
  //   template,
  //   hiddenFields
  // });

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

  // Render the appropriate card component based on category
  const renderCardByCategory = () => {
    switch (safeCategory.categoryId) {
      case 'business':
        return <BusinessCard cardData={safeCardData} hiddenFields={safeHiddenFields} />;
      case 'doctor':
        return <HealthcareCard cardData={safeCardData} hiddenFields={safeHiddenFields} />;
      case 'lawyer':
        return <LawyerCard cardData={safeCardData} hiddenFields={safeHiddenFields} />;
      case 'artist':
        return <ArtistCard cardData={safeCardData} hiddenFields={safeHiddenFields} />;
      case 'makeup-artist':
        return <MakeupArtistCard cardData={safeCardData} hiddenFields={safeHiddenFields} />;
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

  return renderCardByCategory();
};

export default CardRenderer;
