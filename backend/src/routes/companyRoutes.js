// src/routes/companyRoutes.js
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  registerCompany,
  getProfile,
  updateProfile,
} = require("../controllers/companyController");

const router = express.Router();

// All routes here require JWT
router.use(authMiddleware);

// POST /api/company/register  -> create company profile
router.post("/register", registerCompany);

// GET /api/company/profile    -> get current user's profile
router.get("/profile", getProfile);

// PUT /api/company/profile    -> update current user's profile
router.put("/profile", updateProfile);

module.exports = router;
