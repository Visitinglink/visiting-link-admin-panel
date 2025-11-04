import Inquiry from '../models/Inquiry.js';
import Card from '../models/Card.js';
import crypto from 'crypto';
import Razorpay from 'razorpay';

// Initialize Razorpay
let razorpayInstance = null;

const getRazorpayInstance = () => {
  if (!razorpayInstance) {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_SECRET;

    if (!keyId || !keySecret) {
      console.warn('Razorpay credentials not found in environment variables');
      return null;
    }

    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret
    });
  }
  return razorpayInstance;
};

// Create payment order
export const createPaymentOrder = async (req, res) => {
  try {
    const { inquiryId, amount } = req.body;

    if (!inquiryId) {
      return res.status(400).json({ success: false, error: 'Inquiry ID is required' });
    }

    const inquiry = await Inquiry.findById(inquiryId);
    if (!inquiry) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }

    const razorpay = getRazorpayInstance();
    if (!razorpay) {
      return res.status(500).json({ 
        success: false, 
        error: 'Razorpay not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_SECRET in environment variables' 
      });
    }

    // Default amount if not provided
    const paymentAmount = amount || 500; // Default ₹500
    const orderId = `order_${inquiryId}_${Date.now()}`;

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: paymentAmount * 100, // Amount in paise (₹1 = 100 paise)
      currency: 'INR',
      receipt: orderId,
      notes: {
        inquiryId: inquiryId.toString(),
        customerName: inquiry.name,
        customerEmail: inquiry.email
      }
    });

    // Update inquiry with payment info
    inquiry.payment = {
      status: 'Processing',
      amount: paymentAmount,
      currency: 'INR',
      gateway: 'razorpay',
      orderId: razorpayOrder.id,
      gatewayResponse: razorpayOrder
    };
    await inquiry.save();

    res.json({
      success: true,
      orderId: razorpayOrder.id,
      amount: paymentAmount,
      currency: 'INR',
      key: process.env.RAZORPAY_KEY_ID, // Frontend needs this for Razorpay checkout
      receipt: razorpayOrder.receipt
    });
  } catch (err) {
    console.error('Payment order creation error:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message || 'Failed to create payment order' 
    });
  }
};

// Verify payment and update status
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing payment verification parameters' 
      });
    }

    // Verify signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`;
    const signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET)
      .update(text)
      .digest('hex');

    if (signature !== razorpay_signature) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid payment signature' 
      });
    }

    // Find inquiry by orderId
    const inquiry = await Inquiry.findOne({ 'payment.orderId': razorpay_order_id });
    if (!inquiry) {
      return res.status(404).json({ 
        success: false, 
        error: 'Inquiry not found for this payment order' 
      });
    }

    // Update payment status
    inquiry.payment.status = 'Completed';
    inquiry.payment.paymentId = razorpay_payment_id;
    inquiry.payment.paymentDate = new Date();
    inquiry.payment.gatewayResponse = {
      ...inquiry.payment.gatewayResponse,
      verification: {
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
        verifiedAt: new Date()
      }
    };
    await inquiry.save();

    // Update card payment status if card exists
    if (inquiry.cardId) {
      await Card.findByIdAndUpdate(inquiry.cardId, { 
        paymentStatus: 'Done' 
      });
    }

    res.json({
      success: true,
      message: 'Payment verified successfully',
      inquiryId: inquiry._id,
      // This flag tells frontend that card data form can now be shown
      canSubmitCardData: true
    });
  } catch (err) {
    console.error('Payment verification error:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message || 'Failed to verify payment' 
    });
  }
};

// Webhook handler (optional - for server-to-server verification)
export const handlePaymentWebhook = async (req, res) => {
  try {
    const webhookSignature = req.headers['x-razorpay-signature'];
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_SECRET;

    if (!webhookSignature) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing webhook signature' 
      });
    }

    // Verify webhook signature
    const generatedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(JSON.stringify(req.body))
      .digest('hex');

    if (generatedSignature !== webhookSignature) {
      console.error('Invalid webhook signature');
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid webhook signature' 
      });
    }

    const event = req.body.event;
    const payment = req.body.payload?.payment?.entity;

    if (!payment) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid webhook payload' 
      });
    }

    if (event === 'payment.captured') {
      const inquiry = await Inquiry.findOne({ 'payment.orderId': payment.order_id });
      if (inquiry) {
        inquiry.payment.status = 'Completed';
        inquiry.payment.paymentId = payment.id;
        inquiry.payment.paymentDate = new Date(payment.created_at * 1000);
        inquiry.payment.gatewayResponse = {
          ...inquiry.payment.gatewayResponse,
          webhook: {
            event,
            payment,
            receivedAt: new Date()
          }
        };
        await inquiry.save();

        // Update card payment status if card exists
        if (inquiry.cardId) {
          await Card.findByIdAndUpdate(inquiry.cardId, { 
            paymentStatus: 'Done' 
          });
        }

        console.log(`Payment webhook processed for inquiry ${inquiry._id}`);
      }
    } else if (event === 'payment.failed') {
      const inquiry = await Inquiry.findOne({ 'payment.orderId': payment.order_id });
      if (inquiry) {
        inquiry.payment.status = 'Failed';
        inquiry.payment.gatewayResponse = {
          ...inquiry.payment.gatewayResponse,
          webhook: {
            event,
            payment,
            receivedAt: new Date()
          }
        };
        await inquiry.save();
        console.log(`Payment failed for inquiry ${inquiry._id}`);
      }
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Webhook error:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message || 'Failed to process webhook' 
    });
  }
};

// Get payment status for an inquiry
export const getPaymentStatus = async (req, res) => {
  try {
    const { inquiryId } = req.params;

    const inquiry = await Inquiry.findById(inquiryId);
    if (!inquiry) {
      return res.status(404).json({ 
        success: false, 
        error: 'Inquiry not found' 
      });
    }

    res.json({
      success: true,
      payment: inquiry.payment || { status: 'Pending' },
      canSubmitCardData: inquiry.payment?.status === 'Completed' && !inquiry.userCardDataSubmitted
    });
  } catch (err) {
    console.error('Error fetching payment status:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message || 'Failed to fetch payment status' 
    });
  }
};

