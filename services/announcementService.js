import Announcement from "../models/Announcement.js";

// Get announcements for a station with pagination and filtering
export async function getAnnouncementsForStation(
  stationId,
  { page = 1, limit = 10, search = "" } = {}
) {
  const skip = (page - 1) * limit;

  const filter = { stationId };

  // Optional text filtering
  if (search.trim()) {
    filter.text = { $regex: search.trim(), $options: "i" };
  }

  return await Announcement.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
}

// Create a new announcement for a station
export async function createAnnouncement(stationId, text) {
  const doc = await Announcement.create({
    stationId,
    text,
  });

  return doc.toObject();
}