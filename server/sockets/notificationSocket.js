// Les notifications peuvent être envoyées dans une salle propre à chaque utilisateur.
const sendUserNotification = (io, userId, notification) => {
  io.to(`user:${userId}`).emit("new-notification", notification);
};

module.exports = { sendUserNotification };
