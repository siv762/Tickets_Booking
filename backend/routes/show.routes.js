import express from "express";
import { createShow, getShows } from "../controllers/show.controller.js";

const router = express.Router();

router.post("/", createShow);
router.get("/", getShows);

export default router;
