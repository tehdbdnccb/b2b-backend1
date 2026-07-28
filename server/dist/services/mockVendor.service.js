"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulateVendorTurn = simulateVendorTurn;
function simulateVendorTurn(turnCount, initialPrice, targetPrice, agentProposedPrice) {
    // Turn 1: Initial hesitation, offering a tiny discount
    if (turnCount === 1) {
        const discountedPrice = Math.round(initialPrice * 0.95);
        return {
            vendorMessage: `We appreciate your business, but our margins are tight. The lowest we can do right now is $${discountedPrice}.`,
            vendorPrice: discountedPrice,
        };
    }
    // Turn 2: Relenting after tactical empathy / calibrated question
    if (turnCount === 2) {
        const compromisePrice = Math.round(targetPrice + (initialPrice - targetPrice) * 0.3);
        return {
            vendorMessage: `I hear what you're saying regarding budget constraints. If you can commit to prompt payment, I can drop it to $${compromisePrice}.`,
            vendorPrice: compromisePrice,
        };
    }
    // Turn 3+: Agreement or final offer matching agent proposal
    const finalPrice = Math.min(agentProposedPrice, Math.round(targetPrice * 1.02));
    return {
        vendorMessage: `Fair enough. You make a compelling case. We can agree to $${finalPrice} per unit. Let's finalize the order.`,
        vendorPrice: finalPrice,
    };
}
