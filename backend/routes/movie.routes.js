import express from "express";
import protect, { adminOnly } from "../middleware/auth.middleware.js";
import { createMovie, getMovies } from "../controllers/movie.controller.js";

const router = express.Router();

// Admin creates movie
router.post("/", protect, adminOnly, createMovie);

// Public movie list
router.get("/", getMovies);

export default router;
