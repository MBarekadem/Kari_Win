const { Server } = require("socket.io");

let io;

const initializeSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // Exemple: le frontend peut rejoindre une salle liée à un bus.
    socket.on("join-bus-room", (busId) => {
      if (busId) socket.join(`bus:${busId}`);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) throw new Error("Socket.IO has not been initialized");
  return io;
};

module.exports = { initializeSocket, getIO };
