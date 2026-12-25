const Bus = require("../models/Bus");
const asyncHandler = require("../utils/asyncHandler");

const getBuses = asyncHandler(async (req, res) => {
  const buses = await Bus.find().populate("assignedDriver", "name email");
  res.json(buses);
});

const createBus = asyncHandler(async (req, res) => {
  const bus = await Bus.create(req.body);
  res.status(201).json(bus);
});

const getBusById = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id).populate("assignedDriver", "name");
  if (!bus) return res.status(404).json({ message: "Bus not found" });
  res.json(bus);
});

module.exports = { getBuses, createBus, getBusById };
