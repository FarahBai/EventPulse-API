import { validationResult } from "express-validator";
import { login } from "../services/authService.js";

// Handle login requests
export async function loginController(req, res, next) {
  try {
    // Check validation results before authentication logic
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    // Get email and password from request body
    const { email, password } = req.body;

    // Try to login with provided credentials
    const result = await login(email, password);

    // If login failed (wrong email or password)
    if (!result) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Login successful, send back token and user info
    return res.status(200).json(result);
  } catch (err) {
    // Pass errors to error handler
    next(err);
  }
}