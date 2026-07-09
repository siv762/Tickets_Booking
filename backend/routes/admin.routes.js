import express from "express";
import protect, { adminOnly } from "../middleware/auth.middleware.js";
import { getAdminDashboard } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/dashboard", protect, adminOnly, getAdminDashboard);

export default router;
