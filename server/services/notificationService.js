const Notification = require("../models/Notification");

const createNotification = async ({ recipient, title, message, type = "info" }) => {
  return Notification.create({ recipient, title, message, type });
};

module.exports = { createNotification };
