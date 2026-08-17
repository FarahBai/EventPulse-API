import { createAnnouncement } from "../services/announcementService.js";

// Create a new announcement
export async function createAnnouncementController(req, res, next) {
  try {
    // Get station ID from URL parameter
    const { id } = req.params;

    // Get announcement text from request body
    const { text } = req.body;

    // Check if text was provided
    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Announcement text is required",
      });
    }

    // Create announcement using the service
    const announcement = await createAnnouncement(id, text.trim());

    // Get socket.io instance to send real-time updates
    const io = req.app.get("io");

    // If socket.io is available, send announcement to users watching this station
    if (io) {
      io.to(`station:${id}`).emit("newAnnouncement", announcement);
    }

    // Send success response
    return res.status(201).json({
      message: "Announcement created successfully",
      announcement,
    });
  } catch (err) {
    next(err);
  }
}