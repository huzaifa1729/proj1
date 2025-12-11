// src/utils/jwt.js
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  // 90 days validity
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "90d" });
};

module.exports = { generateToken };
