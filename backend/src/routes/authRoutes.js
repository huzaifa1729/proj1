// src/routes/authRoutes.js
const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/authController");

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password min 6 chars"),
    body("full_name").notEmpty().withMessage("Full name is required"),
    body("gender").isIn(["m", "f", "o"]).withMessage("Gender must be m/f/o"),
    body("mobile_no").notEmpty().withMessage("Mobile number is required"),
  ],
  register
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

module.exports = router;
