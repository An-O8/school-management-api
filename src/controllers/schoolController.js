const { pool } = require("../config/database");

// returns distance in km between two lat/lng points using the Haversine formula
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // prevent duplicate entries
    const [existing] = await pool.execute(
      "SELECT id FROM schools WHERE name = ? AND address = ?",
      [name, address]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "A school with this name and address already exists",
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name, address, latitude, longitude]
    );

    return res.status(201).json({
      success: true,
      message: "School added successfully",
      data: {
        id: result.insertId,
        name,
        address,
        latitude,
        longitude,
      },
    });
  } catch (error) {
    console.error("addSchool error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

const listSchools = async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    const [schools] = await pool.execute(
      "SELECT id, name, address, latitude, longitude FROM schools"
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No schools found",
        user_location: { latitude: userLat, longitude: userLon },
        total: 0,
        data: [],
      });
    }

    const sorted = schools
      .map((school) => {
        const lat = parseFloat(school.latitude);
        const lon = parseFloat(school.longitude);
        return {
          ...school,
          latitude: lat,
          longitude: lon,
          distance_km: parseFloat(getDistance(userLat, userLon, lat, lon).toFixed(2)),
        };
      })
      .sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      success: true,
      message: "Schools retrieved and sorted by proximity",
      user_location: { latitude: userLat, longitude: userLon },
      total: sorted.length,
      data: sorted,
    });
  } catch (error) {
    console.error("listSchools error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

module.exports = { addSchool, listSchools };
