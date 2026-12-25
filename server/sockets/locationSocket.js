// Exemple de handler Socket.IO à brancher dans initializeSocket.
// En production, vérifier le JWT du chauffeur et son affectation au bus
// avant d'accepter une position GPS.
const { updateBusLocation } = require("../services/gpsService");

const registerLocationSocket = (io) => {
  io.on("connection", (socket) => {
    socket.on("driver-location-update", async (data, callback) => {
      try {
        const bus = await updateBusLocation(data);
        if (callback) callback({ success: true, busId: bus._id });
      } catch (error) {
        if (callback) callback({ success: false, message: error.message });
      }
    });
  });
};

module.exports = registerLocationSocket;
