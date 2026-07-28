"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startNegotiation = startNegotiation;
exports.nextNegotiationTurn = nextNegotiationTurn;
const agent_service_js_1 = require("../services/agent.service.js");
const mockVendor_service_js_1 = require("../services/mockVendor.service.js");
// In-memory session store for hackathon simplicity
const sessions = new Map();
async function startNegotiation(req, res) {
    try {
        const { item, initialPrice, targetPrice } = req.body;
        if (!item || !initialPrice || !targetPrice) {
            return res.status(400).json({ error: "Missing required fields: item, initialPrice, targetPrice" });
        }
        const sessionId = Math.random().toString(36).substring(2, 9);
        const currentTurn = 1;
        // Initial vendor pushback
        const vendorResp = (0, mockVendor_service_js_1.simulateVendorTurn)(currentTurn, initialPrice, targetPrice, initialPrice);
        // Agent reaction
        const agentResp = await (0, agent_service_js_1.processAgentTurn)(item, targetPrice, vendorResp.vendorMessage, vendorResp.vendorPrice, currentTurn);
        const session = {
            item,
            initialPrice,
            targetPrice,
            currentVendorPrice: agentResp.dealStatus === "accepted" ? agentResp.proposedPrice : vendorResp.vendorPrice,
            turnCount: currentTurn,
            history: [
                { sender: "vendor", message: vendorResp.vendorMessage, price: vendorResp.vendorPrice },
                { sender: "agent", message: agentResp.messageToVendor, price: agentResp.proposedPrice },
            ],
        };
        sessions.set(sessionId, session);
        return res.json({
            sessionId,
            turnCount: currentTurn,
            agentStep: agentResp,
            vendorResponse: vendorResp,
            dealStatus: agentResp.dealStatus,
        });
    }
    catch (error) {
        console.error("Error starting negotiation:", error);
        return res.status(500).json({ error: "Internal server error during negotiation start." });
    }
}
async function nextNegotiationTurn(req, res) {
    try {
        const { sessionId } = req.params;
        const session = sessions.get(sessionId);
        if (!session) {
            return res.status(404).json({ error: "Negotiation session not found." });
        }
        if (session.turnCount >= 3 || session.currentVendorPrice <= session.targetPrice * 1.05) {
            return res.json({
                sessionId,
                turnCount: session.turnCount,
                dealStatus: "accepted",
                message: "Negotiation successfully concluded.",
                finalPrice: session.currentVendorPrice,
                history: session.history,
            });
        }
        session.turnCount += 1;
        // Simulate next vendor response based on previous agent proposal
        const lastAgentPrice = session.history[session.history.length - 1].price;
        const vendorResp = (0, mockVendor_service_js_1.simulateVendorTurn)(session.turnCount, session.initialPrice, session.targetPrice, lastAgentPrice);
        session.currentVendorPrice = vendorResp.vendorPrice;
        session.history.push({ sender: "vendor", message: vendorResp.vendorMessage, price: vendorResp.vendorPrice });
        // Process next agent turn
        const agentResp = await (0, agent_service_js_1.processAgentTurn)(session.item, session.targetPrice, vendorResp.vendorMessage, vendorResp.vendorPrice, session.turnCount);
        session.history.push({ sender: "agent", message: agentResp.messageToVendor, price: agentResp.proposedPrice });
        if (agentResp.dealStatus === "accepted") {
            session.currentVendorPrice = agentResp.proposedPrice;
        }
        sessions.set(sessionId, session);
        return res.json({
            sessionId,
            turnCount: session.turnCount,
            agentStep: agentResp,
            vendorResponse: vendorResp,
            dealStatus: agentResp.dealStatus,
            history: session.history,
        });
    }
    catch (error) {
        console.error("Error in next turn:", error);
        return res.status(500).json({ error: "Internal server error during negotiation turn." });
    }
}
