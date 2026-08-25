import { getAllStations } from "../services/stationService.js";
import { getAnnouncementsForStation } from "../services/announcementService.js";

// GET /api/v1/stations - Get list of all stations
export async function listStations(req, res, next) {
  try {
    const stations = await getAllStations();

    return res.status(200).json(stations);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/stations/:id/announcements
// Get all announcements for a station
export async function stationAnnouncements(req, res, next) {
  try {
    const { id } = req.params;

    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100
    );
    const search = req.query.search || "";

    const announcements = await getAnnouncementsForStation(id, {
      page,
      limit,
      search,
    });

    return res.status(200).json(announcements);
  } catch (err) {
    next(err);
  }
}