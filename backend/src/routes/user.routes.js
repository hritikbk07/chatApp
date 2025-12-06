import { Router } from "express";
import {
  getCurrentUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import { auth, requireRole } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/me", auth, getCurrentUser);
router.get("/", auth, requireRole("admin"), getUsers);
router.get("/:id", auth, requireRole("admin"), getUserById);
router.put("/:id", auth, requireRole("admin"), updateUser);
router.delete("/:id", auth, requireRole("admin"), deleteUser);

export default router;
