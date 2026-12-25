// À compléter si le projet doit accepter des fichiers (photo de profil, documents).
// Installer et configurer multer avant d'activer ce middleware.
const uploadMiddleware = (req, res, next) => {
  next();
};

module.exports = uploadMiddleware;
