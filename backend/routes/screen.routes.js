import express from "express";
import { createScreen, getScreens } from "../controllers/screen.controller.js";
import protect, { adminOnly } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", createScreen);
router.get("/", getScreens);

export default router;
