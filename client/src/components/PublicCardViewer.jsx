import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Loader2, 
  AlertCircle, 
  Share2, 
  Download,
  Eye,
  ExternalLink
} from 'lucide-react';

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
      setCard(data);
    } catch (err) {
      console.error('Error fetching card:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${card.name}'s Digital Business Card`,
          text: `Check out ${card.name}'s digital business card`,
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {card.name}'s Digital Business Card
          </h1>
          <p className="text-gray-600">
            {card.title && card.company && `${card.title} at ${card.company}`}
          </p>
        </div>

        {/* Card Preview */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="max-w-sm mx-auto">
            {/* Profile Section */}
            <div className="text-center mb-6">
              {card.profilePic && (
                <img
                  src={card.profilePic}
                  alt={card.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-gray-200"
                />
              )}
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{card.name}</h2>
              {card.title && (
                <p className="text-lg text-gray-700 mb-1">{card.title}</p>
              )}
              {card.company && (
                <p className="text-gray-600">{card.company}</p>
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-3 mb-6">
              {card.email && (
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-500" />
                  <a 
                    href={`mailto:${card.email}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {card.email}
                  </a>
                </div>
              )}
              {card.phone && (
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-500" />
                  <a 
                    href={`tel:${card.phone}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {card.phone}
                  </a>
                </div>
              )}
              {card.website && (
                <div className="flex items-center space-x-3">
                  <Globe className="h-5 w-5 text-gray-500" />
                  <a 
                    href={card.website.startsWith('http') ? card.website : `https://${card.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {card.website}
                  </a>
                </div>
              )}
            </div>

            {/* About Section */}
            {card.about && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{card.about}</p>
              </div>
            )}

            {/* Services */}
            {card.services && card.services.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Services</h3>
                <div className="flex flex-wrap gap-2">
                  {card.services.map((service, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social Links */}
            {(card.social || card.socialLinks) && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Connect</h3>
                <div className="flex space-x-4 justify-center">
                  {card.social?.linkedin && (
                    <a
                      href={card.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                  {card.social?.twitter && (
                    <a
                      href={card.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {card.social?.facebook && (
                    <a
                      href={card.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                  )}
                  {card.social?.instagram && (
                    <a
                      href={card.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center">
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleShare}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Share2 className="h-5 w-5" />
              <span>Share Card</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
            >
              <Download className="h-5 w-5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Card Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Generated with CardGen</p>
          <p>Views: {card.views || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default PublicCardViewer;
