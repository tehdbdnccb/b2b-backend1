import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import apiRoutes from "./routes/api.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", apiRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(env.PORT, () => {
  console.log(`🚀 B2B Negotiator Server running on port ${env.PORT}`);
});