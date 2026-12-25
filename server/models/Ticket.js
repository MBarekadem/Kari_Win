const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
  ticketCode: { type: String, required: true, unique: true },
  qrCodeData: { type: String },
  price: { type: Number, required: true, min: 0 },
  status: {
    type: String,
    enum: ["valid", "used", "cancelled"],
    default: "valid"
  },
  purchasedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);
