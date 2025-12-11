// src/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const createError = require("http-errors");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"]; // e.g. "Bearer <token>"

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(createError(401, "No token provided"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Save user id on request object
    req.user = { id: decoded.userId };
    next();
  } catch (err) {
    return next(createError(401, "Invalid or expired token"));
  }
};

module.exports = authMiddleware;
