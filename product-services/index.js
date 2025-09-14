import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import redisClient from "./utils/redisClient.js";
import client from "./utils/elasticClient.js";

dotenv.config();
const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
});
const Product = mongoose.model("Product", productSchema);

// Add product
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();

  await client.index({
    index: "products",
    id: product._id.toString(),
    document: {
      name: product.name,
      price: product.price,
      description: product.description,
    },
  });
  await redisClient.del("products"); // invalidate cache
  res.status(201).json(product);
});

// Get products with pagination & cache
app.get("/products", async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const cacheKey = `products:${page}:${limit}`;
  const cached = await redisClient.get(cacheKey);
  if (cached) return res.json(JSON.parse(cached));

  const products = await Product.find()
    .skip((page - 1) * limit)
    .limit(Number(limit));

  await redisClient.setEx(cacheKey, 60, JSON.stringify(products));
  res.json(products);
});

app.listen(4200, () => console.log("Product service running on 4200"));
