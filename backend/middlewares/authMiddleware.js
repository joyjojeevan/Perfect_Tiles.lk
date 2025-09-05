// backend/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  try {
    const hdr = req.headers.authorization || "";
    const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Not authorized" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid/expired token" });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Not authorized as admin" });
  }
};

// Only allow a single super admin (by email) to perform critical actions
const superAdmin = (req, res, next) => {
  const superEmail = (process.env.SUPERADMIN_EMAIL || "").toLowerCase().trim();
  if (!superEmail) {
    // Fallback to admin if env not set
    return admin(req, res, next);
  }
  const currentEmail = (req.user?.email || "").toLowerCase().trim();
  if (currentEmail && currentEmail === superEmail) {
    return next();
  }
  return res.status(403).json({ message: "Not authorized as super admin" });
};

export { protect, admin, superAdmin };
