// src/models/userModel.js
const pool = require("../config/db");

// Create a new user
const createUser = async ({ email, passwordHash, full_name, gender, mobile_no }) => {
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password, gender, mobile_no, signup_type)
     VALUES ($1, $2, $3, $4, $5, 'e')
     RETURNING id, full_name, email, gender, mobile_no`,
    [full_name, email, passwordHash, gender, mobile_no]
  );
  return result.rows[0];
};

// Find user by email
const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1 LIMIT 1`,
    [email]
  );
  return result.rows[0];
};

module.exports = { createUser, findUserByEmail };
