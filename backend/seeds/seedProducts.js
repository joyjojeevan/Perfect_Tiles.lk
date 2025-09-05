import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../models/Product.js";
import { v4 as uuidv4 } from "uuid";

dotenv.config();

const sampleProducts = [
  {
    name: "White Ceramic Floor Tile 12x12",
    description: "Durable white ceramic floor tile perfect for any room.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Ceramic",
    size: "12x12",
    finish: "Glossy",
    price: 2.50,
    stock: 500,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    discountPercent: 0
  },
  {
    name: "Beige Ceramic Floor Tile 18x18",
    description: "Warm beige ceramic tile ideal for living rooms.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Ceramic",
    size: "18x18",
    finish: "Matte",
    price: 4.25,
    stock: 300,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
    discountPercent: 5
  },
  {
    name: "Gray Ceramic Floor Tile 24x24",
    description: "Modern gray ceramic tile with contemporary appeal.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Ceramic",
    size: "24x24",
    finish: "Polished",
    price: 6.75,
    stock: 250,
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400",
    discountPercent: 0
  },
  {
    name: "Marble Look Porcelain 12x24",
    description: "Luxurious marble-look porcelain tile for elegant spaces.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Porcelain",
    size: "12x24",
    finish: "Polished",
    price: 12.99,
    stock: 200,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
    discountPercent: 10
  },
  {
    name: "Wood Look Porcelain Plank 6x24",
    description: "Realistic wood grain porcelain tile planks.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Porcelain",
    size: "6x24",
    finish: "Textured",
    price: 8.50,
    stock: 180,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    discountPercent: 0
  },
  {
    name: "Slate Look Porcelain 24x24",
    description: "Natural slate appearance with porcelain durability.",
    category: "Tiles",
    subcategory: "Floor",
    material: "Porcelain",
    size: "24x24",
    finish: "Textured",
    price: 15.25,
    stock: 150,
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400",
    discountPercent: 8
  },
  {
    name: "White Subway Tile 3x6",
    description: "Classic white subway tile for kitchens and bathrooms.",
    category: "Tiles",
    subcategory: "Wall",
    material: "Ceramic",
    size: "3x6",
    finish: "Glossy",
    price: 1.25,
    stock: 800,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    discountPercent: 0
  },
  {
    name: "Beige Subway Tile 3x6",
    description: "Warm beige subway tile for modern kitchens.",
    category: "Tiles",
    subcategory: "Wall",
    material: "Ceramic",
    size: "3x6",
    finish: "Matte",
    price: 1.35,
    stock: 600,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400",
    discountPercent: 5
  },
  {
    name: "Gray Subway Tile 3x6",
    description: "Contemporary gray subway tile for modern spaces.",
    category: "Tiles",
    subcategory: "Wall",
    material: "Ceramic",
    size: "3x6",
    finish: "Glossy",
    price: 1.45,
    stock: 500,
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=400",
    discountPercent: 0
  },
  {
    name: "White Brick Tile 2x8",
    description: "White brick-look tile for accent walls.",
    category: "Tiles",
    subcategory: "Wall",
    material: "Ceramic",
    size: "2x8",
    finish: "Matte",
    price: 2.15,
    stock: 400,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
    discountPercent: 0
  }
];

async function run() {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO_URI not set");
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    await Product.deleteMany({});
    console.log("Cleared products collection");

    const docs = await Product.insertMany(
      sampleProducts.map(p => ({ ...p, productID: uuidv4() }))
    );
    console.log(`Inserted ${docs.length} products`);
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();