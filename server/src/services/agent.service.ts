import { callAgentLLM } from "./llm.services.js";

export interface AgentNegotiationStep {
  reasoning: string;
  tacticsUsed: string[];
  messageToVendor: string;
  proposedPrice: number;
  dealStatus: "negotiating" | "accepted" | "rejected";
  confidenceScore: number;
}

export async function processAgentTurn(
  item: string,
  targetPrice: number,
  vendorMessage: string,
  currentPrice: number,
  turnCount: number
): Promise<AgentNegotiationStep> {
  const systemPrompt = `
You are an expert B2B procurement negotiation agent trained in tactical empathy and high-stakes negotiation principles (specifically Chris Voss and Dale Carnegie).

Your Goal:
Secure the purchase of "${item}" at or near the target price of $${targetPrice}. The current vendor quote is $${currentPrice}.

Negotiation Guidelines:
1. Use Tactical Empathy & Labeling: Validate the supplier's costs or logistics pressure ("It seems like logistics costs are tight for you right now").
2. Use Calibrated Questions: Ask "How" or "What" questions rather than demanding discounts ("How are we supposed to commit to a long-term contract at this per-unit rate?").
3. Do NOT split the difference prematurely.
4. If turnCount >= 3 or vendor price is within 5% of target price, aim to lock in and set dealStatus to "accepted".

CRITICAL: You MUST respond ONLY with a valid JSON object with the following schema:
{
  "reasoning": "Internal analysis of vendor stance and psychological approach",
  "tacticsUsed": ["Labeling", "Calibrated Question"],
  "messageToVendor": "The exact message or counter-offer to send to the vendor",
  "proposedPrice": number (your recommended counter-offer price),
  "dealStatus": "negotiating" | "accepted" | "rejected",
  "confidenceScore": number (0 to 100)
}
`;

  const userMessage = `Turn ${turnCount}: Vendor says: "${vendorMessage}". Current Vendor Price: $${currentPrice}. Target Price: $${targetPrice}. Generate next negotiation step.`;

  const rawResult = await callAgentLLM(systemPrompt, userMessage);
  
  try {
    const parsed: AgentNegotiationStep = JSON.parse(rawResult);
    return parsed;
  } catch (err) {
    console.error("Failed to parse agent JSON:", rawResult);
    return {
      reasoning: "Failed to parse structured JSON. Falling back to default response.",
      tacticsUsed: ["Fallback"],
      messageToVendor: `How can we reach a deal closer to $${targetPrice}?`,
      proposedPrice: targetPrice,
      dealStatus: "negotiating",
      confidenceScore: 50,
    };
  }
}

