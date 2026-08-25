import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { ensureAdminSeed } from "./services/authService.js";
import setupSockets from "./sockets/main.js";

// Create HTTP server using our Express app
const server = http.createServer(app);

// Create Socket.IO server for real-time communication
const io = new Server(server);

// Make Socket.IO available to Express controllers
app.set("io", io);

// Set up all socket event listeners
setupSockets(io);

// Get port from environment or use 3000 as default
const PORT = process.env.PORT || 3000;

// Connect to MongoDB, seed admin, then start server
async function startServer() {
  try {
    await connectDB();
    await ensureAdminSeed();

    server.listen(PORT, () => {
      console.log(
        "MetroSync Live running at http://localhost:" + PORT
      );
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();