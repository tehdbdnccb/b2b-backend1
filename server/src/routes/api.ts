import { Router } from "express";
import { startNegotiation, nextNegotiationTurn } from "../controllers/negotiation.controller.js";

const router = Router();

router.post("/negotiate/start", startNegotiation);
router.post("/negotiate/:sessionId/turn", nextNegotiationTurn);

export default router;