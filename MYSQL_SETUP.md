# 🌍 TourHub - MySQL Database Integration Guide

## Project Overview
TourHub is a React-based tourism application with a Node.js/Express backend and MySQL database. Users can browse tourist destinations across Indian states and explore attractions in each city.

---

## 📋 Project Structure

```
tourhub/
├── frontend/                    # React application
│   ├── src/
│   │   ├── App.js              # Main app with routing
│   │   ├── Login.js            # Login/authentication page
│   │   ├── Dashboard.js        # Main dashboard with destinations
│   │   ├── PlacePage.js        # Detailed place information
│   │   └── ...
│   └── package.json
│
├── backend/                     # Node.js/Express server
│   ├── server.js               # Express server entry point
│   ├── db.js                   # MySQL connection pool
│   ├── routes/
│   │   └── states.js           # API endpoints for states/places/spots
│   ├── schema.sql              # Database schema
│   ├── init-db.js              # Database initialization script
│   ├── seed.js                 # Data seeding script
│   ├── package.json
│   ├── .env                    # Environment variables
│   └── README.md
│
└── db.json                     # Old local data (backup)
```

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MySQL Server (v5.7+)

### Step 1: Install MySQL

**Windows:**
1. Download from [mysql.com](https://dev.mysql.com/downloads/mysql/)
2. Run the installer
3. Choose **Server only** or **Full** installation
4. Configure MySQL:
   - Default port: `3306`
   - Default user: `root`
   - Set password (or leave empty for development)
5. Start MySQL Service (Services app on Windows)

**Verify Installation:**
```powershell
mysql --version
mysql -u root -p
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Initialize database and seed data
node init-db.js

# This will:
# - Create 'tourhub' database
# - Create all tables (states, places, spots, spot_points)
# - Seed sample data for Andhra Pradesh
```

### Step 3: Start Backend Server

```bash
# Development (with auto-reload)
npm run dev

# Or production
npm start
```

The server will run on `http://localhost:5000`

**Verify Backend:**
```
Visit: http://localhost:5000/health
Visit: http://localhost:5000/states
```

### Step 4: Frontend Setup

```bash
# In root directory or frontend directory
npm install

# Install react-router-dom (already in package.json)
npm install react-router-dom

# Start React app
npm start
```

The app will open on `http://localhost:3000`

---

## 🗄️ Database Schema

### States Table
```sql
CREATE TABLE states (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Places Table
```sql
CREATE TABLE places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  state_id INT NOT NULL,
  city VARCHAR(100) NOT NULL,
  img LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE
);
```

### Spots Table
```sql
CREATE TABLE spots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  place_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
);
```

### Spot Points Table
```sql
CREATE TABLE spot_points (
  id INT AUTO_INCREMENT PRIMARY KEY,
  spot_id INT NOT NULL,
  point TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (spot_id) REFERENCES spots(id) ON DELETE CASCADE
);
```

---

## 📡 API Endpoints

### Get All States with Destinations
```
GET http://localhost:5000/states
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Andhra Pradesh",
    "places": [
      {
        "id": 1,
        "state_id": 1,
        "city": "Visakhapatnam",
        "img": "https://...",
        "spots": [
          {
            "id": 1,
            "place_id": 1,
            "name": "Ramakrishna Beach",
            "points": [
              "One of the most popular beaches in Vizag",
              "Located along Bay of Bengal coastline",
              ...
            ]
          }
        ]
      }
    ]
  }
]
```

### Get Specific State
```
GET http://localhost:5000/states/:stateId
```

---

## 🔧 Configuration

### Backend Environment Variables (.env)
```env
DB_HOST=localhost          # MySQL host
DB_USER=root               # MySQL user
DB_PASSWORD=               # MySQL password (empty by default)
DB_NAME=tourhub            # Database name
PORT=5000                  # API server port
NODE_ENV=development       # Environment
```

### Frontend API URL
In `Dashboard.js`:
```javascript
fetch("http://localhost:5000/states")
```

---

## 🛠️ Troubleshooting

### Issue: "Cannot connect to MySQL"
**Solutions:**
- Ensure MySQL service is running
- Check username/password in `.env`
- Verify MySQL port (default 3306)

```powershell
# Windows - Check MySQL service
Get-Service mysql* | Start-Service

# Or use Services app
services.msc
```

### Issue: "Database doesn't exist"
```bash
# Reinitialize database
node init-db.js
```

### Issue: "Port 5000 already in use"
```bash
# Change port in .env
PORT=5001

# Or kill process using port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: "CORS Error"
The backend includes CORS middleware. If you get CORS errors:
1. Ensure backend is running
2. Check frontend is accessing `http://localhost:5000`
3. Verify backend console shows "Server running on port 5000"

### Issue: "Frontend shows 'Loading' indefinitely"
- Check backend is running
- Open browser DevTools (F12)
- Go to Network tab
- Refresh page and check `/states` request
- Look for error messages

---

## 📊 Adding More Data

### Add New State
```sql
INSERT INTO states (name) VALUES ('Gujarat');
```

### Add New City/Place
```sql
INSERT INTO places (state_id, city, img) 
VALUES (1, 'Pune', 'https://image-url.jpg');
```

### Add New Spot
```sql
INSERT INTO spots (place_id, name) 
VALUES (1, 'Shaniwar Wada');
```

### Add Spot Points
```sql
INSERT INTO spot_points (spot_id, point) 
VALUES (1, 'Historic fort built by Peshwas');
INSERT INTO spot_points (spot_id, point) 
VALUES (1, 'Beautiful architecture');
```

Or use the seed.js format to add bulk data.

---

## 🔄 Data Flow

```
Frontend (React)
    ↓
Login.js → Dashboard.js (shows destinations)
    ↓ (click place)
PlacePage.js (shows details)
    ↓
API Calls
    ↓
Backend (Express)
    ↓
MySQL Database
    ↓
Database Tables (states, places, spots, spot_points)
```

---

## 🚀 Deployment

### To Production:

1. **Build Frontend:**
```bash
npm run build
```

2. **Deploy Backend:**
- Use services like Heroku, AWS, DigitalOcean
- Update `.env` with production database
- Update API URL in React to production server

3. **Deploy Database:**
- Use AWS RDS, MySQL Hostinger, or managed hosting
- Update connection strings in `.env`

---

## 📝 Next Steps

- [ ] Add user authentication (JWT)
- [ ] Add booking/reservations
- [ ] Add user reviews and ratings
- [ ] Add more states and destinations
- [ ] Add payment integration
- [ ] Improve UI with animations
- [ ] Add mobile app version

---

## 📞 Support

For issues or questions:
1. Check error messages in console
2. Verify all services are running
3. Check `.env` configuration
4. Review backend logs
5. Check browser console (F12)

---

**Created:** April 2026
**Version:** 1.0.0
