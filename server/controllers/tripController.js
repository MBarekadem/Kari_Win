const Trip = require("../models/Trip");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à Trip.
const getTrips = asyncHandler(async (req, res) => {
  const items = await Trip.find();
  res.json(items);
});

module.exports = { getTrips };
