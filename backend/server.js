import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/Product.js";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// middleware, allows us to accept JSON data in te req.body
app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Hello backend</h1>");
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products", products);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

app.post("/api/products", async (req, res) => {
  const product = req.body; // user will send this data
  console.log("P R O D U C T", product);

  if (!product.name || !product.price || !product.image) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all fields",
    });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    res.status(201).json({
      success: true,
      data: newProduct,
    });
  } catch (error) {
    console.error("Error creating a product", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

app.put("/api/products:id", async (req, res) => {
  const { id } = req.params;
  const product = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ success: false, message: "Invalid product id" });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("Error updating a product");
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  const { id } = req.params;
  console.log("id to be deleted", id);
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error) {
    console.error("Error deleting a product");

    res.status(404).json({ success: false, message: "Product not found" });
  }
});

console.log(process.env.MONGO_URI);

app.listen(5000, () => {
  connectDB();
  console.log(`Server started at http://localhost:5000`);
});
