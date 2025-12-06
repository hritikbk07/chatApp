import { Router } from "express";
import { getStats } from "../controllers/stats.controller.js";
import { auth, requireRole } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", auth, requireRole("admin"), getStats);

export default router;
