const validateUserProfile = (req, res, next) => {
  const { name, phone } = req.body;
  if (name !== undefined && typeof name !== "string") {
    return res.status(400).json({ message: "Name must be text" });
  }
  if (phone !== undefined && typeof phone !== "string") {
    return res.status(400).json({ message: "Phone must be text" });
  }
  next();
};

module.exports = { validateUserProfile };
