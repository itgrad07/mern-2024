import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productsRouter from "./routes/product.js";

dotenv.config();

const app = express();

// middleware, allows us to accept JSON data in te req.body
app.use(express.json());

app.use("/api/products", productsRouter);

console.log(process.env.MONGO_URI);

app.listen(5000, () => {
  connectDB();
  console.log(`Server started at http://localhost:5000`);
});
