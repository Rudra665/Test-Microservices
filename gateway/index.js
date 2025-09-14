import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";

const app = express();

// Route to product-service
app.use(
  "/products",
  createProxyMiddleware({
    target: "http://product-services:4200/products",
    changeOrigin: true,
  })
);

// Route to search-service
app.use(
  "/search",
  createProxyMiddleware({
    target: "http://search-services:4100/search",
    changeOrigin: true,
  })
);

app.listen(8000, () => console.log("API Gateway running on 8000"));
