import { useState } from "react";
import "./SeatCountModal.css";

const TICKET_PRICE = 190;

const SeatCountModal = ({ onClose, onSelect }) => {
  const [selected, setSelected] = useState(1);

  const totalPrice = selected * TICKET_PRICE;

  return (
    <div className="seat-modal-overlay">
      <div className="seat-modal">

        <h2>How many seats?</h2>

        {/* Seat count selector */}
        <div className="seat-count">
          {[1,2,3,4,5,6,7,8,9,10].map((num) => (
            <button
              key={num}
              className={selected === num ? "active" : ""}
              onClick={() => setSelected(num)}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Price Section */}
        <div className="price-row">
          <div className="price-box">
            <strong>CLUB</strong>
            <p className="price">₹{totalPrice}</p>
            <span className="available">
              ₹{TICKET_PRICE} × {selected}
            </span>
          </div>

          <div className="price-box disabled">
            <strong>EXECUTIVE</strong>
            <p className="price">₹89.35</p>
            <span>SOLD OUT</span>
          </div>
        </div>

        {/* Buttons */}
        <button
          className="select-btn"
          onClick={() => {
            localStorage.setItem("seatCount", selected);
            localStorage.setItem("totalPrice", totalPrice);
            onSelect(selected);
          }}
        >
          Select Seats
        </button>

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

      </div>
    </div>
  );
};

export default SeatCountModal;
