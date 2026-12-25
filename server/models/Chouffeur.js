const mongoose = require("mongoose");

const chauffeurSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  prenom: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  telephone: String,
  CIN: {
    type: String,
    required: true,
    unique: true
  },
  permisConduire: {
    type: String,
    required: true
  },
  disponibilite: {
    type: String,
    enum: ["disponible", "en_service", "indisponible"],
    default: "disponible"
  }
}, { timestamps: true });

module.exports = mongoose.model("Chauffeur", chauffeurSchema);