// Test script to check if a specific card exists
import mongoose from 'mongoose';
import Card from './models/Card.js';
import Inquiry from './models/Inquiry.js';

const testCardExists = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cardgen');
    console.log('Connected to MongoDB');

    const cardId = '68e144e0dbfaf66bf3930ace';
    const inquiryId = '68e1437edbfaf66bf3930aaf';

    // Test 1: Check if card exists
    console.log('\n=== Test 1: Check if Card Exists ===');
    const card = await Card.findById(cardId);
    if (card) {
      console.log('✅ Card found:', {
        id: card._id,
        categoryId: card.categoryId,
        hasData: !!card.data,
        dataKeys: card.data ? Object.keys(card.data) : [],
        adminId: card.adminId
      });
    } else {
      console.log('❌ Card not found with ID:', cardId);
    }

    // Test 2: Check inquiry data
    console.log('\n=== Test 2: Check Inquiry Data ===');
    const inquiry = await Inquiry.findById(inquiryId);
    if (inquiry) {
      console.log('✅ Inquiry found:', {
        id: inquiry._id,
        name: inquiry.name,
        cardId: inquiry.cardId,
        hasGeneratedCard: !!inquiry.generatedCard,
        generatedCardKeys: inquiry.generatedCard ? Object.keys(inquiry.generatedCard) : [],
        assignedTo: inquiry.assignedTo
      });
      
      if (inquiry.generatedCard && inquiry.generatedCard.data) {
        console.log('Generated card data keys:', Object.keys(inquiry.generatedCard.data));
      }
    } else {
      console.log('❌ Inquiry not found with ID:', inquiryId);
    }

    // Test 3: Check all cards for this admin
    console.log('\n=== Test 3: Check All Admin Cards ===');
    const adminCards = await Card.find({ adminId: 'admin' });
    console.log(`Found ${adminCards.length} cards for admin:`, adminCards.map(c => c._id));

    // Test 4: Check if card exists with different adminId
    console.log('\n=== Test 4: Check Card with Different Admin ID ===');
    const cardWithDifferentAdmin = await Card.findOne({ _id: cardId });
    if (cardWithDifferentAdmin) {
      console.log('✅ Card found with different adminId:', cardWithDifferentAdmin.adminId);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testCardExists();
