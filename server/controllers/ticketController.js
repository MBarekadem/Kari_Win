const Ticket = require("../models/Ticket");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à Ticket.
const getTickets = asyncHandler(async (req, res) => {
  const items = await Ticket.find();
  res.json(items);
});

module.exports = { getTickets };
