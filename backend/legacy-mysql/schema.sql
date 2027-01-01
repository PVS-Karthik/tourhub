-- Create States table
CREATE TABLE IF NOT EXISTS states (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Places table
CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  state_id INT NOT NULL,
  city VARCHAR(100) NOT NULL,
  img LONGTEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (state_id) REFERENCES states(id) ON DELETE CASCADE,
  UNIQUE KEY unique_city_per_state (state_id, city)
);

-- Create Spots table
CREATE TABLE IF NOT EXISTS spots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  place_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
);

-- Create Spot Points table
CREATE TABLE IF NOT EXISTS spot_points (
  id INT AUTO_INCREMENT PRIMARY KEY,
  spot_id INT NOT NULL,
  point TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (spot_id) REFERENCES spots(id) ON DELETE CASCADE
);

-- Create Index for better query performance
CREATE INDEX idx_state_id ON places(state_id);
CREATE INDEX idx_place_id ON spots(place_id);
CREATE INDEX idx_spot_id ON spot_points(spot_id);
