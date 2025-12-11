// src/controllers/authController.js
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const createError = require("http-errors");
const { createUser, findUserByEmail } = require("../models/userModel");
const { generateToken } = require("../utils/jwt");

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    // Validate request body (from express-validator)
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw createError(400, "Invalid input");
    }

    const { email, password, full_name, gender, mobile_no } = req.body;

    // 1. Check if email already exists
    const existing = await findUserByEmail(email);
    if (existing) {
      throw createError(400, "Email already exists");
    }

    // 2. Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // 3. Create user in DB
    const user = await createUser({
      email,
      passwordHash,
      full_name,
      gender,
      mobile_no,
    });

    // 4. Send response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user_id: user.id,
        email: user.email,
        full_name: user.full_name,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw createError(400, "Invalid input");
    }

    const { email, password } = req.body;

    // 1. Find user
    const user = await findUserByEmail(email);
    if (!user) {
      throw createError(401, "Invalid credentials");
    }

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw createError(401, "Invalid credentials");
    }

    // 3. Generate JWT token
    const token = generateToken(user.id);

    // 4. Respond with token & basic user info
    res.json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user_id: user.id,
        email: user.email,
        full_name: user.full_name,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
