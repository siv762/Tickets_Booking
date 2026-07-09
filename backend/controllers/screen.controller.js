import Screen from "../models/Screen.js";

export const createScreen = async (req, res) => {
  try {
    const { name, totalSeats } = req.body;

    if (!name || !totalSeats) {
      return res.status(400).json({ message: "All fields required" });
    }

    const screen = await Screen.create({ name, totalSeats });
    res.status(201).json(screen);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getScreens = async (req, res) => {
  try {
    const screens = await Screen.find();
    res.json(screens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
