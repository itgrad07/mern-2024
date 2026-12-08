import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productsRouter from "./routes/product.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// middleware, allows us to accept JSON data in te req.body
app.use(express.json());

app.use("/api/products", productsRouter);

console.log(process.env.MONGO_URI);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server started at http://localhost:${PORT}`);
});
