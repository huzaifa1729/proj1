// src/models/companyModel.js
const pool = require("../config/db");

// Create a new company profile for a user
const createCompanyProfile = async (owner_id, data) => {
  const {
    company_name,
    company_type,
    company_email,
    company_phone,
    company_website,
    address_line1,
    address_line2,
    city,
    state,
    postal_code,
    country,
    logo_url,
    banner_url,
    about,
    established_year,
  } = data;

  const result = await pool.query(
    `INSERT INTO company_profile (
      owner_id,
      company_name,
      company_type,
      company_email,
      company_phone,
      company_website,
      address_line1,
      address_line2,
      city,
      state,
      postal_code,
      country,
      logo_url,
      banner_url,
      about,
      established_year
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
    RETURNING *`,
    [
      owner_id,
      company_name,
      company_type,
      company_email,
      company_phone,
      company_website,
      address_line1,
      address_line2,
      city,
      state,
      postal_code,
      country,
      logo_url,
      banner_url,
      about,
      established_year,
    ]
  );

  return result.rows[0];
};

// Get profile by owner
const getCompanyProfileByOwner = async (owner_id) => {
  const result = await pool.query(
    `SELECT * FROM company_profile WHERE owner_id = $1 LIMIT 1`,
    [owner_id]
  );
  return result.rows[0];
};

// Update profile by owner
const updateCompanyProfile = async (owner_id, data) => {
  const {
    company_name,
    company_type,
    company_email,
    company_phone,
    company_website,
    address_line1,
    address_line2,
    city,
    state,
    postal_code,
    country,
    logo_url,
    banner_url,
    about,
    established_year,
  } = data;

  const result = await pool.query(
    `UPDATE company_profile
     SET
      company_name = $1,
      company_type = $2,
      company_email = $3,
      company_phone = $4,
      company_website = $5,
      address_line1 = $6,
      address_line2 = $7,
      city = $8,
      state = $9,
      postal_code = $10,
      country = $11,
      logo_url = $12,
      banner_url = $13,
      about = $14,
      established_year = $15,
      updated_at = NOW()
     WHERE owner_id = $16
     RETURNING *`,
    [
      company_name,
      company_type,
      company_email,
      company_phone,
      company_website,
      address_line1,
      address_line2,
      city,
      state,
      postal_code,
      country,
      logo_url,
      banner_url,
      about,
      established_year,
      owner_id,
    ]
  );

  return result.rows[0];
};

module.exports = {
  createCompanyProfile,
  getCompanyProfileByOwner,
  updateCompanyProfile,
};
