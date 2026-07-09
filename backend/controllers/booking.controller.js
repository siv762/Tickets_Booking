import Booking from "../models/Booking.js";
import Show from "../models/Show.js";
import { generateTicket } from "../utils/generateTicket.js";


/* ===========================
   LOCK SEATS (STEP 1)
=========================== */
export const lockSeats = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const userId = req.user.id;

    const show = await Show.findById(showId);
    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    for (let seatNo of seats) {
      const seat = show.seats.find(s => s.number === seatNo);

      if (!seat) {
        return res.status(400).json({ message: `Seat ${seatNo} not found` });
      }

      if (seat.isBooked) {
        return res.status(400).json({
          message: `Seat ${seatNo} already booked`
        });
      }

      if (seat.isLocked && seat.lockedBy !== userId) {
        return res.status(400).json({
          message: `Seat ${seatNo} is locked by another user`
        });
      }

      // 🔒 Lock seat
      seat.isLocked = true;
      seat.lockedBy = userId;
      seat.lockedAt = new Date();
    }

    await show.save();

    res.status(200).json({
      message: "Seats locked successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


/* ===========================
   CONFIRM BOOKING (STEP 2)
=========================== */
export const confirmBooking = async (req, res) => {
  try {
    const { showId, seats } = req.body;
    const userId = req.user.id;

    const show = await Show.findById(showId);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    for (let seatNo of seats) {
      const seat = show.seats.find(s => s.number === seatNo);

      if (!seat) {
        return res.status(400).json({ message: `Seat ${seatNo} not found` });
      }

      // ❌ Not locked by this user
      if (seat.lockedBy !== userId) {
        return res.status(403).json({
          message: `Seat ${seatNo} not locked by you`
        });
      }

      // ✅ Confirm booking
      seat.isBooked = true;
      seat.isLocked = false;
      seat.lockedBy = null;
      seat.lockedAt = null;
    }

    // 💾 Save booking
    const booking = await Booking.create({
      user: userId,
      show: showId,
      seats,
      totalPrice: seats.length * show.price
    });

    await show.save();

    // 📄 Generate PDF ticket
    const ticketFile = await generateTicket({
      _id: booking._id,
      movie: show.movie,
      time: show.showTime,
      seats,
      userId,
      totalPrice: booking.totalPrice
    });

    res.status(201).json({
      message: "Booking confirmed",
      booking,
      ticket: ticketFile
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


/* ===========================
   GET MY BOOKINGS
=========================== */
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("show")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


/* ===========================
   AUTO UNLOCK (5 MIN)
=========================== */
setInterval(async () => {
  try {
    const shows = await Show.find();
    const now = new Date();

    for (let show of shows) {
      let updated = false;

      show.seats.forEach(seat => {
        if (
          seat.isLocked &&
          seat.lockedAt &&
          now - seat.lockedAt > 5 * 60 * 1000
        ) {
          seat.isLocked = false;
          seat.lockedBy = null;
          seat.lockedAt = null;
          updated = true;
        }
      });

      if (updated) await show.save();
    }

  } catch (err) {
    console.error("Auto unlock error:", err.message);
  }
}, 60000);