// Validation minimale d'exemple. Pour un projet plus avancé,
// utiliser une bibliothèque comme Joi ou express-validator.
const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: "Password must contain at least 8 characters" });
  }
  next();
};

module.exports = { validateRegister };
