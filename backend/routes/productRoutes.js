import express from "express";
import {
  addProduct,
  getProducts,
  getProductByID,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import { protect, superAdmin } from "../middlewares/authMiddleware.js";
import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure uploads directory exists
const uploadDir = path.resolve("uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, path.resolve("uploads")),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    // Map MIME to extension for safety
    const map = { "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/gif": ".gif" };
    const ext = map[file.mimetype] || path.extname(file.originalname || "");
    cb(null, unique + ext);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (_req, file, cb) => {
    const ok = ["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.mimetype);
    cb(ok ? null : new Error("Only image files are allowed"), ok);
  },
});

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductByID);

// Admin routes
router.post("/", protect, superAdmin, upload.single("image"), addProduct);
router.put("/:id", protect, superAdmin, upload.single("image"), updateProduct);
router.delete("/:id", protect, superAdmin, deleteProduct);

export default router;
