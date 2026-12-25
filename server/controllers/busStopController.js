const BusStop = require("../models/BusStop");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à BusStop.
const getBusStops = asyncHandler(async (req, res) => {
  const items = await BusStop.find();
  res.json(items);
});

module.exports = { getBusStops };
