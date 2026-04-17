const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.MYSQLHOST || process.env.DB_HOST || "localhost",
  port: process.env.MYSQLPORT || process.env.DB_PORT || 3306,
  user: process.env.MYSQLUSER || process.env.DB_USER || "root",
  password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || "",
  database: process.env.MYSQLDATABASE || process.env.DB_NAME || "school_management",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const initializeDatabase = async () => {
  const connection = await mysql.createConnection({
    host: process.env.MYSQLHOST || process.env.DB_HOST || "localhost",
    port: process.env.MYSQLPORT || process.env.DB_PORT || 3306,
    user: process.env.MYSQLUSER || process.env.DB_USER || "root",
    password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || "",
    multipleStatements: true,
  });

  try {
    const dbName = process.env.MYSQLDATABASE || process.env.DB_NAME || "school_management";

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
    await connection.query(`USE \`${dbName}\``);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS schools (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        name       VARCHAR(255)   NOT NULL,
        address    VARCHAR(500)   NOT NULL,
        latitude   DECIMAL(9, 6)  NOT NULL,
        longitude  DECIMAL(10, 6) NOT NULL,
        created_at TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_lat_lng (latitude, longitude)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log("Database initialized successfully");
  } finally {
    await connection.end();
  }
};

module.exports = { pool, initializeDatabase };