import Show from "../models/Show.js";
import Screen from "../models/Screen.js";

export const createShow = async (req, res) => {
  try {
    const { movie, screen, showTime, price } = req.body;

    if (!movie || !screen || !showTime || !price) {
      return res.status(400).json({ message: "All fields required" });
    }

    const screenData = await Screen.findById(screen);
    if (!screenData) {
      return res.status(404).json({ message: "Screen not found" });
    }

    const show = await Show.create({
      movie,
      screen,
      showTime,
      price,
      availableSeats: screenData.totalSeats
    });

    res.status(201).json(show);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getShows = async (req, res) => {
  try {
    const shows = await Show.find()
      .populate("movie")
      .populate("screen");

    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
