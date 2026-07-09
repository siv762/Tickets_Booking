import User from "../models/User.js";
import Movie from "../models/Movie.js";
import Screen from "../models/Screen.js";
import Show from "../models/Show.js";
import Booking from "../models/Booking.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const movies = await Movie.countDocuments();
    const screens = await Screen.countDocuments();
    const shows = await Show.countDocuments();
    const bookings = await Booking.countDocuments();

    res.json({
      users,
      movies,
      screens,
      shows,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      message: "Admin dashboard error",
      error: error.message
    });
  }
};
