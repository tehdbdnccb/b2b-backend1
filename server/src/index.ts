import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import apiRoutes from "./routes/api.js";

const app = express();

// Configure CORS explicitly for cross-origin requests
app.use(
  cors({
    origin: "*", // Allows requests from your Vercel app and any frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

app.use("/api", apiRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(env.PORT, () => {
  console.log(`🚀 B2B Negotiator Server running on port ${env.PORT}`);
});

