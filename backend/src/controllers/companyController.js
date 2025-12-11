// src/controllers/companyController.js
const createError = require("http-errors");
const {
  createCompanyProfile,
  getCompanyProfileByOwner,
  updateCompanyProfile,
} = require("../models/companyModel");

// POST /api/company/register
const registerCompany = async (req, res, next) => {
  try {
    const owner_id = req.user.id; // from authMiddleware

    // Check if profile already exists
    const existing = await getCompanyProfileByOwner(owner_id);
    if (existing) {
      throw createError(400, "Company profile already exists");
    }

    const profile = await createCompanyProfile(owner_id, req.body);

    res.status(201).json({
      success: true,
      message: "Company profile created successfully",
      data: profile,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/company/profile
const getProfile = async (req, res, next) => {
  try {
    const owner_id = req.user.id;

    const profile = await getCompanyProfileByOwner(owner_id);
    if (!profile) {
      throw createError(404, "Company profile not found");
    }

    res.json({
      success: true,
      data: profile,
    });
  } catch (err) {
    next(err);
  }
};

// PUT /api/company/profile
const updateProfile = async (req, res, next) => {
  try {
    const owner_id = req.user.id;

    const existing = await getCompanyProfileByOwner(owner_id);
    if (!existing) {
      throw createError(404, "Company profile not found");
    }

    const updated = await updateCompanyProfile(owner_id, req.body);

    res.json({
      success: true,
      message: "Company profile updated successfully",
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  registerCompany,
  getProfile,
  updateProfile,
};
