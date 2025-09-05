import paypal from "@paypal/checkout-server-sdk";
import dotenv from "dotenv";
import Order from "../models/Order.js";

dotenv.config();

// Configure PayPal environment
const environment =
  process.env.PAYPAL_MODE === "live"
    ? new paypal.core.LiveEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET)
    : new paypal.core.SandboxEnvironment(process.env.PAYPAL_CLIENT_ID, process.env.PAYPAL_CLIENT_SECRET);

const client = new paypal.core.PayPalHttpClient(environment);

// Create PayPal order
export const createPayPalOrder = async (req, res) => {
  try {
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
      return res.status(503).json({ message: "PayPal not configured" });
    }
    const { items, shipping = 0 } = req.body;
    const itemsTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalAmount = (itemsTotal + Number(shipping)).toFixed(2);

    const request = new paypal.orders.OrdersCreateRequest();
    request.prefer("return=representation");
    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [{ amount: { currency_code: "USD", value: totalAmount } }],
    });

    const response = await client.execute(request);
    // return the PayPal order id so the client can approve it
    return res.json({ id: response.result.id });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// Capture PayPal payment (webhook or return URL)
export const capturePayPalPayment = async (req, res) => {
  try {
    if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
      return res.status(503).json({ message: "PayPal not configured" });
    }
    const { orderID, items, shipping = 0 } = req.body;
    const request = new paypal.orders.OrdersCaptureRequest(orderID);
    request.requestBody({});
    const capture = await client.execute(request);

    // Create local order record on successful capture
    const itemsTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalAmount = itemsTotal + Number(shipping);
    const order = new Order({
      user: req.user.id,
      items,
      shippingAddress: {},
      paymentMethod: "PayPal",
      totalAmount,
      paymentStatus: "Paid",
    });
    await order.save();

    res.json(capture.result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Basic webhook placeholder (optional): verify and mark order paid
export const stripeWebhook = async (req, res) => {
  // This is a placeholder. For production, verify event with Stripe signature.
  res.json({ received: true });
};
