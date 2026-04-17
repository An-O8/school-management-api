CREATE DATABASE IF NOT EXISTS school_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE school_management;

CREATE TABLE IF NOT EXISTS schools (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255)   NOT NULL,
  address     VARCHAR(500)   NOT NULL,
  latitude    DECIMAL(9, 6)  NOT NULL,
  longitude   DECIMAL(10, 6) NOT NULL,
  created_at  TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_lat_lng (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- sample data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
  ('Delhi Public School',  'Mathura Road, New Delhi, 110003',         28.559500, 77.258800),
  ('Kendriya Vidyalaya',   'Sector 8, R.K. Puram, New Delhi, 110022', 28.570000, 77.187000),
  ('Modern School',        'Barakhamba Road, New Delhi, 110001',       28.628900, 77.221000),
  ('Springdales School',   'Pusa Road, New Delhi, 110060',             28.644700, 77.164000),
  ('The Shri Ram School',  'Vasant Vihar, New Delhi, 110057',          28.565000, 77.156200);
