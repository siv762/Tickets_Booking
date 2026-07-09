import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: String,
    language: String,
    genre: String,
    duration: Number,
    rating: String
  },
  { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);
