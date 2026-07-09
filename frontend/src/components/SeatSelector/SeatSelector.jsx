import { useState, useEffect } from "react";
import axios from "axios";
import "./SeatSelector.css";

const SHOW_TIMES = ["10:00 AM", "02:10 PM", "06:15 PM"];

const CLUB_ROWS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const EXEC_ROWS = ["K", "L", "M", "N", "O", "P", "Q", "R", "S"];

const LEFT = 10;
const RIGHT = 12;

const SeatSelector = () => {
  const [time, setTime] = useState("02:10 PM");
  const [movieDetails, setMovieDetails] = useState({ title: "Unknown Movie", image: "", language: "Tamil", format: "2D", date: "Sun, 08 Dec" });

  useEffect(() => {
    const stored = localStorage.getItem("selectedMovie");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setMovieDetails({
          title: parsed.title || "Movie",
          image: parsed.image || "",
          language: parsed.language || "Tamil",
          format: parsed.format || "2D",
          date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
        });
      } catch (e) { }
    }
  }, []);

  const [selected, setSelected] = useState([]);
  const seatLimit = parseInt(localStorage.getItem("seatCount") || "2", 10);
  const [sold, setSold] = useState([]);
  const [ticketFile, setTicketFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [birthdayWish, setBirthdayWish] = useState({ name: "", message: "", mediaUrl: "" });
  const [showWishInput, setShowWishInput] = useState(false);

  const toggleSeat = (id) => {
    if (sold.includes(id)) return;

    if (!selected.includes(id) && selected.length >= seatLimit) {
      alert(`You can select up to ${seatLimit} seats based on your selection.`);
      return;
    }

    setSelected(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const confirmBooking = async () => {
    if (selected.length !== seatLimit) {
      alert(`Select exactly ${seatLimit} seat(s) to proceed.`);
      return;
    }

    setLoading(true);
    try {
      let movieName = "Unknown Movie";
      const storedMovie = localStorage.getItem("selectedMovie");
      if (storedMovie) {
        try { movieName = JSON.parse(storedMovie).title; } catch (e) { }
      }

      const response = await axios.post("http://localhost:5000/api/bookings/generate-pdf", {
        movie: movieName,
        time: time,
        seats: selected,
        movieImage: movieDetails.image,
        language: movieDetails.language,
        format: movieDetails.format,
        date: movieDetails.date,
        theater: "Vetri Cinemas (Maattuthavani)"
      });

      if (response.data && response.data.ticket) {
        setTicketFile(response.data.ticket);
      }

      // Save Birthday Wish locally for admin dashboard
      if (showWishInput && birthdayWish.name) {
        const existing = JSON.parse(localStorage.getItem("birthdayWishes")) || [];
        existing.push({ ...birthdayWish, movie: movieName, time, date: new Date().toLocaleDateString() });
        localStorage.setItem("birthdayWishes", JSON.stringify(existing));
      }

      setSold(prev => [...prev, ...selected]);
      setSelected([]);
      alert("🎉 Seats booked successfully!");
    } catch (err) {
      console.error(err);
      alert("Error confirming booking. Showing local fallback.");

      // Save even on error for demo purposes
      if (showWishInput && birthdayWish.name) {
        const existing = JSON.parse(localStorage.getItem("birthdayWishes")) || [];
        existing.push({ ...birthdayWish, movie: "Unknown Movie", time, date: new Date().toLocaleDateString() });
        localStorage.setItem("birthdayWishes", JSON.stringify(existing));
      }

      setSold(prev => [...prev, ...selected]);
      setSelected([]);
    } finally {
      setLoading(false);
    }
  };

  const renderRow = (row) => (
    <div className="seat-row" key={row}>
      <div className="row-label">{row}</div>

      <div className="seat-block">
        {[...Array(LEFT)].map((_, i) => {
          const id = `${row}${i + 1}`;
          return renderSeat(id, i + 1);
        })}
      </div>

      <div className="aisle" />

      <div className="seat-block">
        {[...Array(RIGHT)].map((_, i) => {
          const id = `${row}${LEFT + i + 1}`;
          return renderSeat(id, LEFT + i + 1);
        })}
      </div>
    </div>
  );

  const renderSeat = (id, num) => (
    <button
      key={id}
      className={`seat 
        ${selected.includes(id) ? "selected" : ""} 
        ${sold.includes(id) ? "sold" : ""}`}
      onClick={() => toggleSeat(id)}
      disabled={sold.includes(id)}
    >
      {num}
    </button>
  );

  return (
    <div className="bms-wrapper">

      {/* DYNAMIC MOVIE CONTEXT TICKET */}
      <div className="context-card">
        <div className="context-left">
          {movieDetails.image ? <img src={movieDetails.image} alt="movie poster" /> : <div className="no-img">No Image</div>}
        </div>
        <div className="context-right">
          <h2>{movieDetails.title} ({movieDetails.language})</h2>
          <p className="context-meta">{movieDetails.language}, {movieDetails.format}</p>
          <p className="context-meta">{movieDetails.date} | {time}</p>
          <p className="context-theater">Vetri Cinemas (Maattuthavani)</p>

          <div className="context-divider"></div>

          <div className="context-bottom">
            <div className="context-col">
              <span className="context-label">SCREEN</span>
              <span className="context-value">SCREEN 1</span>
            </div>
            <div className="context-col">
              <span className="context-label">{selected.length} TICKET(S)</span>
              <span className="context-value seats-value">{selected.length > 0 ? selected.join(", ") : "None Selected"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="time-bar">
        {SHOW_TIMES.map(t => (
          <button
            key={t}
            className={`time-btn ${time === t ? "active" : ""}`}
            onClick={() => setTime(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="seat-container">
        <div className="price-label">₹218 CLUB</div>
        {CLUB_ROWS.map(renderRow)}
        <div className="price-label">₹89 EXECUTIVE</div>
        {EXEC_ROWS.map(renderRow)}
      </div>

      <div className="screen-wrap">
        <div className="screen">All eyes this way please!</div>
      </div>

      <div className="legend">
        <span><i className="box available"></i> Available</span>
        <span><i className="box selected"></i> Selected</span>
        <span><i className="box sold"></i> Sold</span>
      </div>

      {/* BIRTHDAY WISH FEATURE */}
      <div className="birthday-wish-section">
        <label className="wish-toggle">
          <input
            type="checkbox"
            checked={showWishInput}
            onChange={(e) => setShowWishInput(e.target.checked)}
          />
          🎉 Add a Birthday Wish for the Theater Interval screen?
        </label>

        {showWishInput && (
          <div className="wish-inputs">
            <input
              type="text"
              placeholder="Recipient Name"
              value={birthdayWish.name}
              onChange={e => setBirthdayWish({ ...birthdayWish, name: e.target.value })}
              className="wish-input"
            />
            <input
              type="text"
              placeholder="Short Birthday Message"
              maxLength={50}
              value={birthdayWish.message}
              onChange={e => setBirthdayWish({ ...birthdayWish, message: e.target.value })}
              className="wish-input"
            />
            <input
              type="url"
              placeholder="Youtube / Image / Video URL (Optional)"
              value={birthdayWish.mediaUrl}
              onChange={e => setBirthdayWish({ ...birthdayWish, mediaUrl: e.target.value })}
              className="wish-input"
            />
          </div>
        )}
      </div>

      {!ticketFile ? (
        <button
          className="confirm-btn"
          onClick={confirmBooking}
          disabled={loading || selected.length !== seatLimit}
        >
          {loading ? "Processing..." : `Confirm (${selected.length}/${seatLimit})`}
        </button>
      ) : (
        <a
          href={`http://localhost:5000/tickets/${ticketFile}`}
          target="_blank"
          rel="noopener noreferrer"
          className="download-btn"
        >
          🎟 Download Ticket (PDF)
        </a>
      )}

    </div>
  );
};

export default SeatSelector;
