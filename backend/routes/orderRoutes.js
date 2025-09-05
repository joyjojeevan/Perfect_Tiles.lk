import express from "express";
import { protect, admin } from "../middlewares/authMiddleware.js";
import { createOrder, getUserOrders, getAllOrders, createPaymentIntent } from "../controllers/orderController.js";
import { createPayPalOrder, capturePayPalPayment } from "../controllers/paymentController.js";

const router = express.Router();

// User routes
router.post("/", protect, createOrder);
router.post("/payment-intent", protect, createPaymentIntent);
router.get("/myorders", protect, getUserOrders);

// Admin routes
router.get("/", protect, admin, getAllOrders);

// Paypal routes moved under /paypal
router.post("/paypal/create", protect, createPayPalOrder);
router.post("/paypal/capture", protect, capturePayPalPayment);

export default router;
