import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Loader2,
  AlertCircle,
  Share2,
  Download,
  Save,
  SaveIcon,
  SaveAll,
  DownloadIcon,
  Check,
  Heart,
} from "lucide-react";
import CardRenderer from "./CardRenderer";
import UserAuthModal from "./UserAuthModal";
import AdminNotificationModal from "./AdminNotificationModal";
import UnsaveConfirmModal from "./UnsaveConfirmModal";
import { useAuth } from "../contexts/AuthContext";
import {
  saveCard,
  getSavedCards,
  removeSavedCard,
  getAuthData,
  authenticatedFetch,
} from "../api/auth";

const PublicCardViewer = () => {
  const { cardId } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [card, setCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showUnsaveModal, setShowUnsaveModal] = useState(false);
  const [isCardSaved, setIsCardSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedCards, setSavedCards] = useState([]);
  const [showSavePrompt, setShowSavePrompt] = useState(false);

  useEffect(() => {
    fetchCard();
  }, [cardId]);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Only check saved cards for regular users, not admin users
      if (
        !user?.isAdmin &&
        user?.role !== "admin" &&
        user?.role !== "superadmin"
      ) {
        checkIfCardSaved();
      }
    }
  }, [isAuthenticated, user, cardId]);

  // Show save prompt after 3 seconds for non-admin users
  useEffect(() => {
    // Don't prompt if already saved or admin/superadmin
    if (
      user?.isAdmin ||
      user?.role === "admin" ||
      user?.role === "superadmin" ||
      isCardSaved
    ) {
      return;
    }

    const timer = setTimeout(() => {
      setShowSavePrompt(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [user, isCardSaved]);

  const fetchCard = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/cards/${cardId}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Card not found");
        }
        throw new Error("Failed to fetch card");
      }

      const data = await response.json();
      // console.log('Card data received:', data);
      // console.log('Card structure:', {
      //   hasCard: !!data.card,
      //   hasData: !!data.data,
      //   cardData: data.card?.data,
      //   categoryId: data.card?.categoryId,
      //   customizations: data.card?.customizations
      // });
      setCard(data);

      // Update view count
      await updateViewCount();
    } catch (err) {
      // console.error('Error fetching card:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const redirectToUserPanelViaCode = async () => {
    try {
      const resp = await authenticatedFetch(`/auth/mint-code`, {
        method: "POST",
        body: JSON.stringify({
          allowedOrigin: "https://card-gen-landing-page.vercel.app",
        }),
      });
      const code = resp?.code;
      if (code) {
        const dest = new URL(
          "https://card-gen-landing-page.vercel.app/auth/callback"
        );
        dest.searchParams.set("code", code);
        dest.searchParams.set("state", "card-viewer");
        window.location.href = dest.toString();
        return;
      }
    } catch (e) {
      // fall through to saved-cards
    }
    window.location.href =
      "https://card-gen-landing-page.vercel.app/saved-cards";
  };

  const updateViewCount = async () => {
    try {
      const response = await fetch(`/api/cards/${cardId}/view`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        // console.log('View count updated:', result);
        // Update the local card state with new view count
        setCard((prevCard) => ({
          ...prevCard,
          card: {
            ...prevCard.card,
            views: result.views,
          },
        }));
      } else {
        // console.error('Failed to update view count');
      }
    } catch (err) {
      // console.error('Error updating view count:', err);
    }
  };

  // const handleShare = async () => {
  //   const cardData = card.card?.data || card.data || {};
  //   const companyName = cardData.companyName || "Business";

  //   if (navigator.share) {
  //     try {
  //       await navigator.share({
  //         title: `${companyName}'s Digital Business Card`,
  //         text: `Check out ${companyName}'s digital business card`,
  //         url: window.location.href,
  //       });
  //     } catch (err) {
  //       // console.log('Error sharing:', err);
  //     }
  //   } else {
  //     // Fallback: copy to clipboard
  //     try {
  //       await navigator.clipboard.writeText(window.location.href);
  //       alert("Link copied to clipboard!");
  //     } catch (err) {
  //       // console.log('Error copying to clipboard:', err);
  //     }
  //   }

  //   // Best-effort: increment share count on server (ignore failures)
  //   try {
  //     await fetch(`/api/cards/${cardId}/share`, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //     });
  //   } catch (e) {
  //     // console.warn('Failed to update share count', e);
  //   }
  // };

  const checkIfCardSaved = async () => {
    try {
      // Skip checking saved cards for admin users
      if (
        user?.isAdmin ||
        user?.role === "admin" ||
        user?.role === "superadmin"
      ) {
        setIsCardSaved(false);
        return;
      }

      const response = await getSavedCards();
      const userSavedCards = response.data.savedCards || [];
      const isSaved = userSavedCards.some(
        (savedCard) => savedCard._id === cardId
      );
      setIsCardSaved(isSaved);
      setSavedCards(userSavedCards);
    } catch (error) {
      // console.error('Error checking saved cards:', error);
      // If it's an admin user error, just set as not saved
      if (error.message.includes("Admin users cannot access saved cards")) {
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
    if (
      user?.isAdmin ||
      user?.role === "admin" ||
      user?.role === "superadmin"
    ) {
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
      // Redirect to user panel via short-lived code
      await redirectToUserPanelViaCode();
    } catch (error) {
      // console.error('Error saving card:', error);
      if (error.message.includes("Admin users cannot save cards")) {
        setShowAdminModal(true);
      } else {
        alert("Failed to save card. Please try again.");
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
      alert("Card removed from saved cards!");
    } catch (error) {
      // console.error('Error removing card:', error);
      alert("Failed to remove card. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleAuthSuccess = async (userData, cardIdToSave) => {
    // After successful login/registration, save the card
    try {
      await saveCard(cardIdToSave);
      setIsCardSaved(true);
      // Redirect via short-lived code
      await redirectToUserPanelViaCode();
    } catch (error) {
      // console.error('Error saving card after auth:', error);
      alert("Failed to save card. Please try again.");
    }
  };

  const handleDownload = () => {
    // This would implement card download functionality
    alert("Download functionality coming soon!");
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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Card Not Found
          </h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => (window.location.href = "/")}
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
  // console.log('PublicCardViewer - Customizations detected:', customizations);
  // console.log('PublicCardViewer - Customizations keys:', Object.keys(customizations));

  // Get category name from categoryId
  const getCategoryName = (categoryId) => {
    const categoryMap = {
      business: "Business",
      doctor: "Doctor",
      lawyer: "Lawyer",
      artist: "Artist",
      "makeup-artist": "Makeup Artist",
      "interior-designer": "Interior Designer",
      "travel-agent": "Travel Agent",
      ecommerce: "E-commerce",
    };
    return categoryMap[categoryId] || "Business";
  };

  // Ensure cardId is present in the data passed to CardRenderer
  const cardMongoId = card.card?._id || cardId;
  const cardDataWithId = { ...cardData, _id: cardMongoId };

  return (
    <div className="">
      <div className="">
        {/* Header */}
        {/* <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {cardData.storeName || cardData.companyName || cardData.customCardData?.companyName || 'Business'}'s Digital Business Card
          </h1>
          <p className="text-gray-600">
            {getCategoryName(categoryId)} Business Card
          </p>
        </div> */}

        {/* Card Preview using CardRenderer */}
        <div className="bg-white rounded-2xl lg:p-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            {/* <button 
              onClick={handleSaveCard}
              disabled={saving || (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin')}
              className={`px-4 py-1 rounded-full transition-colors flex items-center gap-1 ${
                (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin')
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : isCardSaved 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
              } ${saving ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isCardSaved ? (
                <Check className="h-4 w-4" />
              ) : (
                <Heart className="h-4 w-4" />
              )}
              <span className="text-base">
                {saving ? (isCardSaved ? 'Removing...' : 'Saving...') : 
                 (user?.isAdmin || user?.role === 'admin' || user?.role === 'superadmin') ? 'Admin' :
                 isCardSaved ? 'Remove' : 'Save'}
              </span>
            </button> */}
          </div>
          <div className="flex justify-center items-center">
            <div className="w-fit relative mt-6">
              {/* <button
                onClick={handleShare}
                className="bg-gray-200 hover:bg-gray-200 border-0 border-black text-black px-2 py-0.5 rounded-lg transition-colors duration-300 flex items-center gap-1 absolute top-2 right-8 z-10"
              >
                <img src="/share.svg" alt="Share" className="w-3 h-3" />
                <span className="text-black text-xs">Share</span>
              </button> */}

              {(() => {
                // console.log('PublicCardViewer - Passing to CardRenderer:', {
                //   cardData: cardData,
                //   categoryId: categoryId,
                //   categoryName: getCategoryName(categoryId),
                //   hiddenFields: hiddenFields,
                //   customizations: customizations
                // });
                return null;
              })()}
              <CardRenderer
                cardData={cardDataWithId}
                category={{
                  categoryId: categoryId,
                  categoryName: getCategoryName(categoryId),
                }}
                hiddenFields={hiddenFields}
                customisations={customizations}
                isCustom={isCustom}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="">
          {/* <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save className="h-5 w-5" />
            <span>Save Card</span>
          </button> */}
          {/* <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Download className="h-5 w-5" />
            <span>Download</span>
          </button> */}
        </div>

        {/* Footer */}
        {/* <div className="text-center text-gray-500 text-sm">
          <p>Generated with CardGen</p>
          <p className="mt-1">Views: {card.card?.views || 0}</p>
          {console.log("Card data by me", card.card.views)}
        </div> */}
      </div>

      {/* Save Prompt Modal */}
      {showSavePrompt &&
        !isCardSaved &&
        !(
          user?.isAdmin ||
          user?.role === "admin" ||
          user?.role === "superadmin"
        ) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl w-[90%] max-w-sm p-5 relative">
              <h3 className="text-lg font-semibold mb-2">Save this card?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Quick access later from your saved cards.
              </p>
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setShowSavePrompt(false)}
                  className="px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800"
                >
                  Not now
                </button>
                <button
                  onClick={() => {
                    setShowSavePrompt(false);
                    handleSaveCard();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 text-white"
                >
                  Save
                </button>
              </div>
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
        cardTitle={
          card?.card?.data?.companyName ||
          card?.card?.data?.storeName ||
          "Business Card"
        }
      />
    </div>
  );
};

export default PublicCardViewer;
