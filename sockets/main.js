import { setIo } from "./ioInstance.js";

// Main function to set up all socket events
export default function setupSockets(io) {
  // Save io instance so other files can use it
  setIo(io);

  // Listen for new socket connections
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    // When user joins a station room
    socket.on("joinStation", (stationId) => {
      // Add this socket to the station room
      const room = `station:${stationId}`;
      socket.join(room);

      // Count how many people are watching this station
      const watcherCount = io.sockets.adapter.rooms.get(room)?.size || 0;

      // Tell everyone in the room how many watchers there are
      io.to(room).emit("watcherCount", watcherCount);
    });

    // When user leaves a station room
    socket.on("leaveStation", (stationId) => {
      const room = `station:${stationId}`;

      // Remove this socket from the station room
      socket.leave(room);

      // Count remaining watchers
      const watcherCount = io.sockets.adapter.rooms.get(room)?.size || 0;

      // Update everyone with new watcher count
      io.to(room).emit("watcherCount", watcherCount);
    });

    // When socket disconnects
    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
}