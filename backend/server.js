import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import productsRouter from "./routes/product.js";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

// middleware, allows us to accept JSON data in te req.body
app.use(express.json());

app.use("/api/products", productsRouter);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  // "*" in Express v4
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(PORT, () => {
  connectDB();
  console.log(`Server started at http://localhost:${PORT}`);
});
