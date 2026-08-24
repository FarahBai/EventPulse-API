import { setIo } from "./ioInstance.js";

// Main function to set up all socket events
export default function setupSockets(io) {
  // Save io instance so other files can use it
  setIo(io);

  // Listen for new socket connections
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // When user joins or switches to a station
    socket.on("joinStation", (stationId) => {
      // Leave the previous station room if the user was already watching one
      if (socket.currentStation) {
        const previousStationId = socket.currentStation;
        const previousRoom = `station:${previousStationId}`;

        socket.leave(previousRoom);

        const previousCount =
          io.sockets.adapter.rooms.get(previousRoom)?.size || 0;

        io.to(previousRoom).emit("presenceUpdate", {
          stationId: previousStationId,
          watchers: previousCount,
        });
      }

      // Join the new station room
      const room = `station:${stationId}`;
      socket.join(room);

      // Remember which station this socket is watching
      socket.currentStation = stationId;

      // Count viewers in the new room
      const viewerCount = io.sockets.adapter.rooms.get(room)?.size || 0;

      // Send updated viewer count to everyone in the room
      io.to(room).emit("presenceUpdate", {
        stationId,
        watchers: viewerCount,
      });
    });

    // When user explicitly leaves a station
    socket.on("leaveStation", (stationId) => {
      const room = `station:${stationId}`;

      socket.leave(room);

      if (socket.currentStation === stationId) {
        socket.currentStation = null;
      }

      const viewerCount =
        io.sockets.adapter.rooms.get(room)?.size || 0;

      io.to(room).emit("presenceUpdate", {
        stationId,
        watchers: viewerCount,
      });
    });

    // When socket disconnects
    socket.on("disconnect", () => {
      if (socket.currentStation) {
        const stationId = socket.currentStation;
        const room = `station:${stationId}`;

        const viewerCount =
          io.sockets.adapter.rooms.get(room)?.size || 0;

        io.to(room).emit("presenceUpdate", {
          stationId,
          watchers: viewerCount,
        });
      }

      console.log("Socket disconnected:", socket.id);
    });
  });
}