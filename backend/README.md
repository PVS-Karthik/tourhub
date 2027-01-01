# TourHub Backend API

Node.js/Express server with MySQL database for TourHub tourism application.

## Setup Instructions

### 1. Install MySQL Server
- Download and install MySQL from [mysql.com](https://dev.mysql.com/downloads/mysql/)
- Start the MySQL service
- Default credentials: 
  - Host: `localhost`
  - User: `root`
  - Password: (empty by default)

### 2. Install Dependencies
```bash
cd backend
npm install
```

### 3. Initialize Database
```bash
node init-db.js
```
This command will:
- Create the `tourhub` database
- Create all required tables
- Seed sample data from db.json

### 4. Start the Server
```bash
npm start
```
Or for development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## Environment Variables (.env)
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tourhub
PORT=5000
NODE_ENV=development
```

## API Endpoints

### Get All States with Cities and Spots
```
GET /states
```
Returns all states with nested places and tourist spots.

### Get Specific State
```
GET /states/:stateId
```
Returns a specific state with all its places and spots.

## Database Schema

- **states**: Stores state information
- **places**: Stores cities/places within states
- **spots**: Stores tourist attractions within places
- **spot_points**: Stores details/features of tourist spots

## Troubleshooting

**MySQL Connection Error**
- Ensure MySQL is running
- Check credentials in .env file
- Verify database exists: `mysql -u root -e "USE tourhub;"`

**Port 5000 Already in Use**
- Change PORT in .env file
- Or kill the process: `netstat -ano | findstr :5000` (Windows)

**Permission Denied**
- Ensure your MySQL user has sufficient privileges
- Grant all privileges: `GRANT ALL PRIVILEGES ON tourhub.* TO 'root'@'localhost';`
