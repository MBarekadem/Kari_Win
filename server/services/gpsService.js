const Bus = require("../models/Bus");
const { getIO } = require("../config/socket");

const updateBusLocation = async ({ busId, latitude, longitude }) => {
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    throw new Error("Valid latitude and longitude are required");
  }

  const bus = await Bus.findByIdAndUpdate(
    busId,
    { currentLocation: { latitude, longitude, updatedAt: new Date() } },
    { new: true }
  );

  if (!bus) throw new Error("Bus not found");

  getIO().to(`bus:${busId}`).emit("bus-location-updated", {
    busId, latitude, longitude, updatedAt: bus.currentLocation.updatedAt
  });

  return bus;
};

module.exports = { updateBusLocation };
