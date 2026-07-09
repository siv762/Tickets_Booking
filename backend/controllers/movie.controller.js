import Movie from "../models/Movie.js";

/**
 * CREATE MOVIE (ADMIN)
 * POST /api/movies
 */
export const createMovie = async (req, res) => {
  try {
    const { title, language, genre, duration } = req.body;

    if (!title || !language || !genre || !duration) {
      return res.status(400).json({ message: "All fields required" });
    }

    const movie = await Movie.create({
      title,
      language,
      genre,
      duration,
    });

    res.status(201).json(movie);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * GET ALL MOVIES
 * GET /api/movies
 */
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
