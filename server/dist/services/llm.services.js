"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.callAgentLLM = callAgentLLM;
const generative_ai_1 = require("@google/generative-ai");
const env_js_1 = require("../config/env.js");
const genAI = new generative_ai_1.GoogleGenerativeAI(env_js_1.env.GEMINI_API_KEY);
async function callAgentLLM(systemPrompt, userMessage) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [{ text: systemPrompt }],
                },
                {
                    role: "model",
                    parts: [{ text: "I understand. I will follow these guidelines." }],
                },
            ],
        });
        const result = await chat.sendMessage(userMessage);
        const response = result.response;
        return response.text() || "{}";
    }
    catch (error) {
        console.error("Error calling LLM:", error);
        throw new Error("Failed to generate agent response.");
    }
}
