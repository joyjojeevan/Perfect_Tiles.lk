import Order from "../models/Order.js";
import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY;
const stripe = STRIPE_KEY ? new Stripe(STRIPE_KEY) : null;

// Create order
export const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod, shipping = 0 } = req.body;
  try {
    const itemsTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalAmount = itemsTotal + Number(shipping);

    let order = new Order({
      user: req.user.id,
      items,
      shippingAddress,
      paymentMethod,
      totalAmount,
      paymentStatus: paymentMethod === "COD" ? "Pending" : "Pending"
    });

    // If payment method is card, create Stripe PaymentIntent
    if (paymentMethod === "Card") {
      if (!stripe) {
        return res.status(503).json({ message: "Card payments not configured" });
      }
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(totalAmount * 100), // in cents
        currency: "usd",
        metadata: { orderID: order.orderID }
      });
      order.stripePaymentIntentID = paymentIntent.id;
    }

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all orders for logged-in user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Admin: get all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "fullName email");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create Stripe PaymentIntent separately for client confirmation
export const createPaymentIntent = async (req, res) => {
  try {
    if (!stripe) {
      return res.status(503).json({ message: "Card payments not configured" });
    }
    const { items } = req.body;
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100),
      currency: "usd",
      automatic_payment_methods: { enabled: true }
    });
    res.json({ clientSecret: intent.client_secret });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
