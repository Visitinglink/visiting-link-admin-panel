import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Loader2, 
  AlertCircle, 
  Share2, 
  Download,
  Save
} from 'lucide-react';
import CardRenderer from './CardRenderer';

const PublicCardViewer = () => {
  const { cardId } = useParams();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCard();
  }, [cardId]);

  const fetchCard = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/cards/${cardId}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Card not found');
        }
        throw new Error('Failed to fetch card');
      }
      
      const data = await response.json();
      console.log('Card data received:', data);
      console.log('Card structure:', {
        hasCard: !!data.card,
        hasData: !!data.data,
        cardData: data.card?.data,
        categoryId: data.card?.categoryId,
        customizations: data.card?.customizations
      });
      setCard(data);
      
      // Update view count
      await updateViewCount();
    } catch (err) {
      console.error('Error fetching card:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateViewCount = async () => {
    try {
      const response = await fetch(`/api/cards/${cardId}/view`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('View count updated:', result);
        // Update the local card state with new view count
        setCard(prevCard => ({
          ...prevCard,
          card: {
            ...prevCard.card,
            views: result.views
          }
        }));
      } else {
        console.error('Failed to update view count');
      }
    } catch (err) {
      console.error('Error updating view count:', err);
    }
  };

  const handleShare = async () => {
    const cardData = card.card?.data || card.data || {};
    const companyName = cardData.companyName || 'Business';
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${companyName}'s Digital Business Card`,
          text: `Check out ${companyName}'s digital business card`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
      } catch (err) {
        console.log('Error copying to clipboard:', err);
      }
    }
  };

  const handleDownload = () => {
    // This would implement card download functionality
    alert('Download functionality coming soon!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading card...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Card Not Found</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (!card) {
    return null;
  }

  // Extract card data from the response structure
  const cardData = card.card?.data || card.data || {};
  const categoryId = card.card?.categoryId || card.categoryId;
  const customizations = card.card?.customizations || card.customizations || {};
  const isCustom = !!(card.card?.isCustom || card.isCustom);
  const hiddenFields = card.card?.hiddenFields || card.hiddenFields || [];
  
  // Debug: Log what customizations are being detected
  console.log('PublicCardViewer - Customizations detected:', customizations);
  console.log('PublicCardViewer - Customizations keys:', Object.keys(customizations));
  
  // Get category name from categoryId
  const getCategoryName = (categoryId) => {
    const categoryMap = {
      'business': 'Business',
      'doctor': 'Doctor',
      'lawyer': 'Lawyer',
      'artist': 'Artist',
      'makeup-artist': 'Makeup Artist',
      'interior-designer': 'Interior Designer',
      'travel-agent': 'Travel Agent',
      'ecommerce': 'E-commerce'
    };
    return categoryMap[categoryId] || 'Business';
  };

  // Ensure cardId is present in the data passed to CardRenderer
  const cardMongoId = card.card?._id || cardId;
  const cardDataWithId = { ...cardData, _id: cardMongoId };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {cardData.storeName || cardData.companyName || cardData.customCardData?.companyName || 'Business'}'s Digital Business Card
          </h1>
          <p className="text-gray-600">
            {getCategoryName(categoryId)} Business Card
          </p>
        </div>

        {/* Card Preview using CardRenderer */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex justify-center">
            {(() => {
              console.log('PublicCardViewer - Passing to CardRenderer:', {
                cardData: cardData,
                categoryId: categoryId,
                categoryName: getCategoryName(categoryId),
                hiddenFields: hiddenFields,
                customizations: customizations
              });
              return null;
            })()}
            <CardRenderer
              cardData={cardDataWithId}
              category={{ categoryId: categoryId, categoryName: getCategoryName(categoryId) }}
              hiddenFields={hiddenFields}
              customisations={customizations}
              isCustom={isCustom}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="h-5 w-5" />
            <span>Save Card</span>
          </button>
          {/* <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Download className="h-5 w-5" />
            <span>Download</span>
          </button> */}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          <p>Generated with CardGen</p>
          <p className="mt-1">Views: {card.card?.views || 0}</p>
          {/* {console.log("Card data by me", card.card.views)} */}
        </div>
      </div>
    </div>
  );
};

export default PublicCardViewer;