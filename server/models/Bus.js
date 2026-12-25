const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  registrationNumber: { type: String, required: true, unique: true, trim: true },
  label: { type: String, trim: true },
  capacity: { type: Number, min: 1 },
  status: {
    type: String,
    enum: ["available", "in_service", "maintenance", "inactive"],
    default: "available"
  },
  assignedDriver: { type: mongoose.Schema.Types.ObjectId, ref: "Chauffeur", default: null },
  currentLocation: {
    latitude: Number,
    longitude: Number,
    updatedAt: Date
  }
}, { timestamps: true });

module.exports = mongoose.model("Bus", busSchema);
