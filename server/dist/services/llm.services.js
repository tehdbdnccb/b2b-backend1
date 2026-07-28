"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.callAgentLLM = callAgentLLM;
const openai_1 = __importDefault(require("openai"));
const env_js_1 = require("../config/env.js");
const openai = new openai_1.default({
    apiKey: env_js_1.env.OPENAI_API_KEY,
});
async function callAgentLLM(systemPrompt, userMessage) {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage },
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
        });
        return response.choices[0].message.content || "{}";
    }
    catch (error) {
        console.error("Error calling LLM:", error);
        throw new Error("Failed to generate agent response.");
    }
}
