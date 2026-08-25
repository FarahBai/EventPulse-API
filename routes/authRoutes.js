import express from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";
import { loginController } from "../controllers/authController.js";

// Create router for authentication routes
const router = express.Router();

// Limit login attempts to prevent abuse
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    message: "Too many login attempts. Please try again later.",
  },
});

// Validate login input
const loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("A valid email is required."),
  body("password")
    .notEmpty()
    .withMessage("Password is required."),
];

// POST /api/v1/auth/login - Login endpoint
router.post("/login", loginLimiter, loginValidation, loginController);

export default router;