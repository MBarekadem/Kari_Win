const Chouffeur = require("../models/Chouffeur");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à Chouffeur.
const getChouffeurs = asyncHandler(async (req, res) => {
  const items = await Chouffeur.find();
  res.json(items);
});

module.exports = { getChouffeurs };
