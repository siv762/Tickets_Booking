import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import movieRoutes from "./routes/movie.routes.js";
import screenRoutes from "./routes/screen.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import showRoutes from "./routes/show.routes.js";
import adminRoutes from "./routes/admin.routes.js";


dotenv.config();

const app = express();

/* =======================
   MIDDLEWARE
======================= */
app.use(cors());
app.use(express.json());

/* =======================
   TEST ROOT ROUTE
======================= */
app.get("/", (req, res) => {
  res.send("Movie Ticket Booking API is running 🚀");
});

/* =======================
   ROUTES
======================= */
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/screens", screenRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/shows", showRoutes);
app.use("/api/admin", adminRoutes);

// Serve static tickets folder
app.use("/tickets", express.static("tickets"));


/* =======================
   DATABASE + SERVER
======================= */
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
  });
