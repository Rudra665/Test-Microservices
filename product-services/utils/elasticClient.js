import { Client } from "@elastic/elasticsearch";
import dotenv from "dotenv";

dotenv.config();

const client = new Client({
  node: process.env.ELASTIC_SEARCH_URL,
  auth: {
    apiKey: process.env.ELASTIC_SEARCH_AUTH_KEY,
  },
  requestTimeout: 120000, // 2 minutes for safety
});

export default client;
