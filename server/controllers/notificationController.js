const Notification = require("../models/Notification");
const asyncHandler = require("../utils/asyncHandler");

// Exemple de lecture. Ajoute ici les opérations propres à Notification.
const getNotifications = asyncHandler(async (req, res) => {
  const items = await Notification.find();
  res.json(items);
});

module.exports = { getNotifications };
