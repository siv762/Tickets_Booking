import "./MovieCard.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SeatCountModal from "../SeatCountModal/SeatCountModal";

const MovieCard = ({ movie }) => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleSeatSelect = (count) => {
    localStorage.setItem("seatCount", count);
    localStorage.setItem("selectedMovie", JSON.stringify(movie));
    setShowModal(false);
    navigate("/seats");
  };

  return (
    <>
      <div className="movie-card">
        <img
          src={movie.image}
          alt={movie.title}
          className="movie-image"
        />

        <div className="movie-info">
          <h3>{movie.title}</h3>
          <p className="desc">{movie.description}</p>

          <p className="meta">
            ⏱ {movie.duration} mins | 🎞 {movie.language}
          </p>

          <button
            className="book-btn"
            onClick={() => setShowModal(true)}
          >
            🎟 Book Now
          </button>
        </div>
      </div>

      {showModal && (
        <SeatCountModal
          onClose={() => setShowModal(false)}
          onSelect={handleSeatSelect}
        />
      )}
    </>
  );
};

export default MovieCard;
