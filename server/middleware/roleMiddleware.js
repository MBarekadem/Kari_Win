const allowRoles = (...roles) => (req, res, next) => {
  if (!req.Chouffeur || !roles.includes(req.Chouffeur.role)) {
    return res.status(403).json({ message: "Access forbidden for this role" });
  }
  next();
};

module.exports = { allowRoles };
