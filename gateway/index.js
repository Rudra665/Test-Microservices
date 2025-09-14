import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

// Route to product-service
app.use(
  "/products",
  createProxyMiddleware({
    target: `${process.env.PRODUCT_SERVICE_URL}/products`,
    changeOrigin: true,
  })
);

// Route to search-service
app.use(
  "/search",
  createProxyMiddleware({
    target: `${process.env.SEARCH_SERVICE_URL}/search`,
    changeOrigin: true,
  })
);

app.listen(8000, () => console.log("API Gateway running on 8000"));
