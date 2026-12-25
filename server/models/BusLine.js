const mongoose = require("mongoose");

const busLineSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  origin: { type: String, required: true },
  destination: { type: String, required: true },
  stops: [{ type: mongoose.Schema.Types.ObjectId, ref: "BusStop" }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("BusLine", busLineSchema);
