import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  show: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Show",
    required: true
  },
  seats: {
    type: [String],
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  },
  birthdayWish: {
    name: { type: String, default: "" },
    message: { type: String, default: "" }
  }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
