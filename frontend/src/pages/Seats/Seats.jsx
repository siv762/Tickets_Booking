import { useState } from "react";
import "./Seats.css";

const SEAT_PRICE = {
  CLUB: 218,
  EXECUTIVE: 89,
};

const layout = [
  { section: "CLUB", rows: ["A","B","C","D","E","F","G","H","I","J"] },
  { section: "EXECUTIVE", rows: ["K","L","M","N","O","P","Q"] }
];

const SOLD = ["A5","A6","B8","C10","K3","L4"];

export default function Seats() {
  const seatLimit = 2; // example
  const [selected, setSelected] = useState([]);

  const toggleSeat = (seat) => {
    if (SOLD.includes(seat)) return;

    if (selected.includes(seat)) {
      setSelected(selected.filter(s => s !== seat));
    } else if (selected.length < seatLimit) {
      setSelected([...selected, seat]);
    }
  };

  return (
    <div className="seat-wrapper">

      <div className="screen-text">All eyes this way please!</div>
      <div className="screen"></div>

      {layout.map(({ section, rows }) => (
        <div key={section} className="section">
          <div className="section-title">
            ₹{SEAT_PRICE[section]} {section}
          </div>

          {rows.map(row => (
            <div key={row} className="seat-row">
              <span className="row-name">{row}</span>

              <div className="seat-block">
                {[...Array(10)].map((_, i) => {
                  const seat = `${row}${i + 1}`;
                  return (
                    <button
                      key={seat}
                      className={`seat 
                        ${SOLD.includes(seat) ? "sold" : ""}
                        ${selected.includes(seat) ? "selected" : ""}
                      `}
                      onClick={() => toggleSeat(seat)}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              <div className="aisle"></div>

              <div className="seat-block">
                {[...Array(12)].map((_, i) => {
                  const seat = `${row}${i + 11}`;
                  return (
                    <button
                      key={seat}
                      className={`seat 
                        ${SOLD.includes(seat) ? "sold" : ""}
                        ${selected.includes(seat) ? "selected" : ""}
                      `}
                      onClick={() => toggleSeat(seat)}
                    >
                      {i + 11}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="legend">
        <span><i className="box available"></i>Available</span>
        <span><i className="box selected"></i>Selected</span>
        <span><i className="box sold"></i>Sold</span>
      </div>

      <div className="summary">
        Selected Seats: {selected.join(", ") || "None"}
      </div>
    </div>
  );
}
