import Product from "../models/Product.js";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

// Add new product (Admin)
export const addProduct = async (req, res) => {
  const { name, description, category, price, stock, image, material, size, finish, discountPercent } = req.body;

  try {
    const product = new Product({
      productID: uuidv4(),
      name,
      description,
      category,
      price,
      stock,
      image: req.file ? `/uploads/${req.file.filename}` : image,
      material,
      size,
      finish,
      discountPercent: Number(discountPercent) || 0,
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const { q, category, material, minPrice, maxPrice } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (material) filter.material = material;
    if (q) filter.name = { $regex: q, $options: "i" };

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single product by productID
export const getProductByID = async (req, res) => {
  try {
    const { id } = req.params;
    let product = await Product.findOne({ productID: id });
    if (!product && mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id);
    }
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update product (Admin)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOne({ productID: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });

    Object.assign(product, req.body);
    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    }
    if (typeof product.discountPercent !== "undefined") {
      product.discountPercent = Number(product.discountPercent) || 0;
    }
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete product (Admin)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ productID: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
