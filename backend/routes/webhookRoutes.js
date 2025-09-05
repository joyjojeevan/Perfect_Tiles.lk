import express from "express";
import { stripeWebhook } from "../controllers/paymentController.js";

const router = express.Router();

// Stripe webhook endpoint
router.post("/", express.raw({ type: "application/json" }), stripeWebhook);

export default router;
