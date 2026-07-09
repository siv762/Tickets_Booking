import express from "express";
import protect from "../middleware/auth.middleware.js";

import {
   lockSeats,
   confirmBooking,
   getMyBookings
} from "../controllers/booking.controller.js";

const router = express.Router();

/* ===========================
   STEP 1: LOCK SEATS
=========================== */
router.post("/lock", protect, lockSeats);

/* ===========================
   STEP 2: CONFIRM BOOKING
=========================== */
router.post("/confirm", protect, confirmBooking);

/* ===========================
   GET MY BOOKINGS
=========================== */
router.get("/my", protect, getMyBookings);

/* ===========================
   GENERATE PDF IMMEDIATELY (For Demo purposes)
=========================== */
router.post("/generate-pdf", async (req, res) => {
   try {
      const { movie, time, seats, movieImage, language, format, theater, date } = req.body;
      const { generateTicket } = await import("../utils/generateTicket.js");
      const ticketFile = await generateTicket({
         _id: Math.floor(Math.random() * 1000000),
         movie: movie || "Movie Ticket",
         time: time || "TBD",
         seats: seats || [],
         movieImage,
         language,
         format,
         theater,
         date,
         userId: "Guest"
      });
      res.status(200).json({ ticket: ticketFile });
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
});

export default router;