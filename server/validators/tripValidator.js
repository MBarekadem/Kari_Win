const validateTrip = (req, res, next) => {
  const { bus, driver, line, departureTime } = req.body;
  if (!bus || !driver || !line || !departureTime) {
    return res.status(400).json({
      message: "Bus, driver, line and departureTime are required"
    });
  }
  next();
};

module.exports = { validateTrip };
