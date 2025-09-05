import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productID: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  category: {
    type: String
  },
  subcategory: {
    type: String // e.g., Floor, Wall, Outdoor
  },
  material: {
    type: String // e.g., Ceramic, Porcelain, Marble
  },
  size: {
    type: String // e.g., 600x600mm, 12x24"
  },
  finish: {
    type: String // e.g., Matte, Glossy
  },
  price: {
    type: Number,
    required: true
  },
  discountPercent: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  stock: {
    type: Number,
    default: 0
  },
  image: {
    type: String // URL of product image
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Product", productSchema);
