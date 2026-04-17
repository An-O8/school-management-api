# School Management API

A REST API built with **Node.js**, **Express.js**, and **MySQL** that lets you add schools and retrieve them sorted by proximity to any location.

## Tech Stack

- Node.js + Express.js v4
- MySQL 8 (via `mysql2`)
- `express-validator` for input validation
- `xss` for sanitization
- `dotenv` for config

---

## Getting Started

**Requirements:** Node.js v16+, MySQL 8+

```bash
git clone https://github.com/An-O8/school-management-api
cd school-management-api
npm install
cp .env.example .env        # Mac/Linux
copy .env.example .env      # Windows
```

Fill in your MySQL credentials in `.env`, then:

```bash
npm run dev    # development
npm start      # production
```

The database and table are created automatically on first run.

---

## Live API

Base URL: `https://school-management-api-production-7e8f.up.railway.app`

Postman Docs: https://documenter.getpostman.com/view/54088792/2sBXqDs3XK

---

## Environment Variables

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
NODE_ENV=development
```

---

## API Endpoints

### `POST /addSchool`

Adds a new school. All fields are required.

**Request body:**
```json
{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, 110003",
  "latitude": 28.5595,
  "longitude": 77.2588
}
```

**Response `201`:**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, 110003",
    "latitude": 28.5595,
    "longitude": 77.2588
  }
}
```

Returns `422` if validation fails, `409` if a school with the same name and address already exists.

---

### `GET /listSchools?latitude=&longitude=`

Returns all schools sorted by distance from the given coordinates (nearest first).

**Example:**
```
GET /listSchools?latitude=28.6315&longitude=77.2167
```

**Response `200`:**
```json
{
  "success": true,
  "message": "Schools retrieved and sorted by proximity",
  "user_location": { "latitude": 28.6315, "longitude": 77.2167 },
  "total": 2,
  "data": [
    {
      "id": 3,
      "name": "Modern School",
      "address": "Barakhamba Road, New Delhi, 110001",
      "latitude": 28.6289,
      "longitude": 77.221,
      "distance_km": 0.47
    },
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Mathura Road, New Delhi, 110003",
      "latitude": 28.5595,
      "longitude": 77.2588,
      "distance_km": 8.23
    }
  ]
}
```

Distance is calculated using the **Haversine formula** (great-circle distance, rounded to 2 decimal places).

---

## Project Structure

```
src/
├── config/database.js              # Connection pool + auto DB/table creation
├── controllers/schoolController.js # Business logic + distance calculation
├── middleware/validators.js        # Validation + XSS sanitization
├── routes/schoolRoutes.js
├── app.js
└── server.js
docs/
├── schema.sql
└── SchoolManagement_postman_collection.json
```

---

## Testing

Import `docs/SchoolManagement_postman_collection.json` into Postman and set `baseUrl` to:
- `http://localhost:3000` for local testing
- `https://school-management-api-production-7e8f.up.railway.app` for live testing

Add a few schools first, then call `listSchools` to verify the proximity sorting.

---

## Deployment

Tested deployment options: **Railway** and **Render** (both support Node.js + MySQL).

1. Push to GitHub
2. Connect repo on Railway or Render
3. Set environment variables from `.env.example`
4. Start command: `node src/server.js`
