import express from "express";
import {
  listStations,
  stationAnnouncements,
} from "../controllers/stationController.js";
import { createAnnouncementController } from "../controllers/announcementController.js";
import { requireAdmin } from "../middleware/middleware.auth.js";
import { body, param, validationResult } from "express-validator";

// Create router for station routes
const router = express.Router();

// Validate announcement input
const announcementValidation = [
  param("id")
    .trim()
    .notEmpty()
    .withMessage("Invalid station ID."),
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Announcement text is required.")
    .isLength({ max: 500 })
    .withMessage("Announcement text must not exceed 500 characters."),
];

// Return validation errors before auth/database logic
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};

// GET /api/v1/stations - Get all stations
router.get("/", listStations);

// GET /api/v1/stations/:id/announcements
router.get("/:id/announcements", stationAnnouncements);

// POST /api/v1/stations/:id/announcements - Admin only
router.post(
  "/:id/announcements",
  requireAdmin,
  announcementValidation,
  validateRequest,
  createAnnouncementController
);

export default router;