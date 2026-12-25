const crypto = require("crypto");
const Ticket = require("../models/Ticket");

const createTicket = async ({ passenger, trip, price }) => {
  const ticketCode = crypto.randomUUID();
  // TODO: générer une image QR avec une bibliothèque dédiée si nécessaire.
  return Ticket.create({ passenger, trip, price, ticketCode, qrCodeData: ticketCode });
};

module.exports = { createTicket };
