import jwt from "jsonwebtoken";

// Middleware to check if user is an admin
export function requireAdmin(req, res, next) {
  // Get authorization header from request
  const authHeader = req.headers.authorization;

  // Split "Bearer token123" into ["Bearer", "token123"]
  const parts = authHeader?.split(" ");

  // Check if token is provided in correct format
  if (!parts || parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({
      message: "Authorization token required",
    });
  }

  const token = parts[1];

  try {
    // Verify token and decode the data inside it
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user has admin role
    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    // Save user info to request for next middleware/controller
    req.user = decoded;

    // User is admin, continue to next function
    next();
  } catch (err) {
    // Token is invalid or expired
    return res.status(401).json({
      message: "Invalid token",
    });
  }
}