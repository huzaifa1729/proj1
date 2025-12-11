-- =====================================================
--  Database Schema for Bluestock Warmup Project
--  Includes: users, company_profile
-- =====================================================

-- Drop tables if they exist (for clean re-import)
DROP TABLE IF EXISTS company_profile CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- =====================================================
-- USERS TABLE
-- =====================================================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(200) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('m', 'f', 'o')),
    mobile_no VARCHAR(20),
    signup_type VARCHAR(5) DEFAULT 'e' CHECK (signup_type IN ('e', 'g', 'f')),
    is_email_verified BOOLEAN DEFAULT FALSE,
    is_mobile_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- COMPANY PROFILE TABLE
-- =====================================================

CREATE TABLE company_profile (
    id SERIAL PRIMARY KEY,
    owner_id INT REFERENCES users(id) ON DELETE CASCADE,

    company_name VARCHAR(200) NOT NULL,
    company_type VARCHAR(100),
    company_email VARCHAR(150),
    company_phone VARCHAR(50),
    company_website VARCHAR(255),

    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),

    logo_url TEXT,
    banner_url TEXT,

    about TEXT,
    established_year INT,

    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Optional index for faster searching by owner
CREATE INDEX idx_company_owner ON company_profile(owner_id);

-- =====================================================
-- Insert Sample User (optional)
-- Password = "password123" (bcrypt hash below)
-- =====================================================

INSERT INTO users (full_name, email, password, gender, mobile_no, signup_type, is_email_verified)
VALUES 
('Test User', 'test1@example.com', 
 '$2b$10$hGQfZDSuFQLYolFJxuxB7uTsMbQdkWXNoKGItgRZcRwbMuiUvrcgS', 
 'm', '9876543210', 'e', TRUE);

-- =====================================================
-- END OF FILE
-- =====================================================
