import Announcement from "../models/Announcement.js";

// TODO: Get all announcements for a specific station (newest first)
export async function getAnnouncementsForStation(stationId) {
  return await Announcement.find({ stationId }).sort({ createdAt: -1 });
}

// TODO: Create a new announcement for a station
export async function createAnnouncement(stationId, text) {
  // Create announcement in database
  const doc = await Announcement.create({
    stationId,
    text,
  });

  // Convert to plain JavaScript object and return
  return doc.toObject();
}