import Card from "../models/Card.js";
import { generateQR } from "../utils/generateQR.js";

// Get all cards (with optional filtering)
export const getAllCards = async (req, res) => {
  try {
    const { status, isPublic } = req.query;
    const filter = { userId: 'admin' }; // Only show admin cards
    
    if (status) filter.status = status;
    if (isPublic !== undefined) filter.isPublic = isPublic === 'true';
    
    const cards = await Card.find(filter)
      .sort({ updatedAt: -1 });
    
    res.json(cards);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get card by ID (public or private)
export const getCardById = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });

    // Increment view count for public cards
    if (card.isPublic) {
      card.views += 1;
      card.lastViewed = new Date();
      await card.save();
    }

    // Generate shareable link and QR dynamically
    const shareableLink = card.shareableLink || `${process.env.FRONTEND_URL}/card/${card._id}`;
    const qrCode = await generateQR(shareableLink);

    res.json({ 
      card, 
      shareableLink, 
      qrCode,
      publicUrl: card.publicUrl 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get card by submission ID (for directory integration)
export const getCardBySubmissionId = async (req, res) => {
  try {
    const { submissionId } = req.params;
    console.log('Looking for card with submissionId:', submissionId);
    
    const card = await Card.findOne({ submissionId }).populate('submissionId');
    console.log('Found card:', card ? 'Yes' : 'No');
    
    if (!card) {
      console.log('No card found for submissionId:', submissionId);
      return res.status(404).json({ error: "No customized card found for this submission" });
    }

    res.json(card);
  } catch (err) {
    console.error('Error in getCardBySubmissionId:', err);
    res.status(500).json({ error: err.message });
  }
};

// Create new card
export const createCard = async (req, res) => {
  try {
    const cardData = {
      ...req.body,
      userId: 'admin' // Since this is admin-only panel, always use 'admin'
    };
    
    console.log('Creating card with data:', cardData);
    console.log('SubmissionId being saved:', cardData.submissionId);
    
    const newCard = new Card(cardData);
    await newCard.save();
    
    console.log('Card created successfully with ID:', newCard._id);
    console.log('Card submissionId:', newCard.submissionId);
    
    // Generate QR code for the new card
    const qrCode = await generateQR(newCard.publicUrl);
    newCard.qrCode = qrCode;
    await newCard.save();
    
    res.status(201).json(newCard);
  } catch (err) {
    console.error('Create card error:', err);
    res.status(400).json({ error: err.message });
  }
};

// Update card
export const updateCard = async (req, res) => {
  try {
    console.log('Updating card with ID:', req.params.id);
    console.log('Update data:', req.body);
    console.log('SubmissionId in update:', req.body.submissionId);
    
    const updated = await Card.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    
    if (!updated) return res.status(404).json({ error: "Card not found" });
    
    console.log('Card updated successfully. New submissionId:', updated.submissionId);
    res.json(updated);
  } catch (err) {
    console.error('Update card error:', err);
    res.status(400).json({ error: err.message });
  }
};

// Delete card
export const deleteCard = async (req, res) => {
  try {
    const deleted = await Card.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Card not found" });
    
    res.json({ message: "Card deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle card public status
export const toggleCardPublic = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });
    
    card.isPublic = !card.isPublic;
    await card.save();
    
    res.json({ 
      message: `Card ${card.isPublic ? 'published' : 'unpublished'} successfully`,
      isPublic: card.isPublic 
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get card analytics
export const getCardAnalytics = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });
    
    res.json({
      views: card.views,
      lastViewed: card.lastViewed,
      createdAt: card.createdAt,
      updatedAt: card.updatedAt,
      isPublic: card.isPublic
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
