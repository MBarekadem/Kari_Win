const mongoose = require("mongoose");

const busStopSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  address: String,
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  }
}, { timestamps: true });

module.exports = mongoose.model("BusStop", busStopSchema);
