"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const negotiation_controller_js_1 = require("../controllers/negotiation.controller.js");
const router = (0, express_1.Router)();
router.post("/negotiate/start", negotiation_controller_js_1.startNegotiation);
router.post("/negotiate/:sessionId/turn", negotiation_controller_js_1.nextNegotiationTurn);
exports.default = router;
