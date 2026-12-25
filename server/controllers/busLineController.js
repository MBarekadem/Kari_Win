const BusLine = require("../models/BusLine");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à BusLine.
const getBusLines = asyncHandler(async (req, res) => {
  const items = await BusLine.find();
  res.json(items);
});

module.exports = { getBusLines };
