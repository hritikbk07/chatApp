import { Router } from "express";
import { getMessages } from "../controllers/message.controller.js";
import { auth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", auth, getMessages);

export default router;
