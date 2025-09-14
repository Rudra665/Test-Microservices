import express from "express";
import dotenv from "dotenv";
import elasticClient from "./utils/elasticClient.js";

dotenv.config();
const app = express();
app.use(express.json());

// Search products
app.get("/search", async (req, res) => {
  const { q } = req.query;
  const result = await elasticClient.search({
    index: "products",
    query: {
      multi_match: { query: q, fields: ["name"] },
    },
  });
  res.json(result.hits.hits.map((h) => h._source));
});

// Seed mock products into Elasticsearch
app.post("/seed", async (req, res) => {
  const mockProducts = [
    { name: "Apple iPhone", price: 1000 },
    { name: "Samsung Galaxy", price: 800 },
  ];
  for (let product of mockProducts) {
    await elasticClient.index({
      index: "products",
      document: product,
    });
  }
  res.json({ message: "Seeded!" });
});

app.listen(4100, () => console.log("Search service running on 4100"));
