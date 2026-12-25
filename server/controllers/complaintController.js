const Complaint = require("../models/Complaint");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à Complaint.
const getComplaints = asyncHandler(async (req, res) => {
  const items = await Complaint.find();
  res.json(items);
});

module.exports = { getComplaints };
