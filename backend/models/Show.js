import mongoose from "mongoose";

const seatSchema = new mongoose.Schema({
  number: {
    type: String, // Example: A1, A2, B1
    required: true
  },

  isBooked: {
    type: Boolean,
    default: false
  },

  isLocked: {
    type: Boolean,
    default: false
  },

  lockedBy: {
    type: String, // userId
    default: null
  },

  lockedAt: {
    type: Date,
    default: null
  }
});

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true
  },

  screen: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Screen",
    required: true
  },

  showTime: {
    type: Date,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  totalSeats: {
    type: Number,
    required: true
  },

  seats: {
    type: [seatSchema],
    default: []
  }

}, { timestamps: true });


// ✅ AUTO CREATE SEATS (A1, A2... B1, B2...)
showSchema.pre("save", function (next) {
  if (this.seats.length === 0) {
    const rows = ["A", "B", "C", "D", "E"]; // you can increase
    const seatsPerRow = Math.ceil(this.totalSeats / rows.length);

    let generatedSeats = [];

    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        generatedSeats.push({
          number: `${row}${i}`
        });
      }
    });

    this.seats = generatedSeats.slice(0, this.totalSeats);
  }

  next();
});

export default mongoose.model("Show", showSchema);