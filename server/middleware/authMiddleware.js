const jwt = require("jsonwebtoken");
const Chouffeur = require("../models/Chouffeur");

const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const Chouffeur = await Chouffeur.findById(decoded.id);

    if (!Chouffeur || !Chouffeur.isActive) {
      return res.status(401).json({ message: "Invalid or inactive account" });
    }

    req.Chouffeur = Chouffeur;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = { protect };
