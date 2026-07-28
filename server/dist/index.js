"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const env_js_1 = require("./config/env.js");
const api_js_1 = __importDefault(require("./routes/api.js"));
const app = (0, express_1.default)();
// Configure CORS explicitly for cross-origin requests
app.use((0, cors_1.default)({
    origin: "*", // Allows requests from your Vercel app and any frontend
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express_1.default.json());
app.use("/api", api_js_1.default);
app.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});
app.listen(env_js_1.env.PORT, () => {
    console.log(`🚀 B2B Negotiator Server running on port ${env_js_1.env.PORT}`);
});
