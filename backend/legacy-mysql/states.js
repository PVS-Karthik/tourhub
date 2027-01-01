const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all states with places and spots
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    const [states] = await connection.query(
      'SELECT id, name FROM states ORDER BY name'
    );

    const statesWithData = await Promise.all(
      states.map(async (state) => {
        const [places] = await connection.query(
          'SELECT id, state_id, city, img FROM places WHERE state_id = ? ORDER BY city',
          [state.id]
        );

        const placesWithSpots = await Promise.all(
          places.map(async (place) => {
            const [spots] = await connection.query(
              'SELECT id, place_id, name FROM spots WHERE place_id = ? ORDER BY name',
              [place.id]
            );

            const spotsWithPoints = await Promise.all(
              spots.map(async (spot) => {
                const [points] = await connection.query(
                  'SELECT point FROM spot_points WHERE spot_id = ? ORDER BY id',
                  [spot.id]
                );
                return {
                  ...spot,
                  points: points.map(p => p.point)
                };
              })
            );

            return {
              ...place,
              spots: spotsWithPoints
            };
          })
        );

        return {
          ...state,
          places: placesWithSpots
        };
      })
    );

    connection.release();
    res.json(statesWithData);
  } catch (error) {
    console.error('Error fetching states:', error);
    res.status(500).json({ error: 'Failed to fetch states' });
  }
});

// Get a single state with all its data
router.get('/:stateId', async (req, res) => {
  try {
    const { stateId } = req.params;
    const connection = await pool.getConnection();

    const [state] = await connection.query(
      'SELECT id, name FROM states WHERE id = ?',
      [stateId]
    );

    if (state.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'State not found' });
    }

    const [places] = await connection.query(
      'SELECT id, state_id, city, img FROM places WHERE state_id = ?',
      [stateId]
    );

    const placesWithSpots = await Promise.all(
      places.map(async (place) => {
        const [spots] = await connection.query(
          'SELECT id, place_id, name FROM spots WHERE place_id = ?',
          [place.id]
        );

        const spotsWithPoints = await Promise.all(
          spots.map(async (spot) => {
            const [points] = await connection.query(
              'SELECT point FROM spot_points WHERE spot_id = ? ORDER BY id',
              [spot.id]
            );
            return {
              ...spot,
              points: points.map(p => p.point)
            };
          })
        );

        return {
          ...place,
          spots: spotsWithPoints
        };
      })
    );

    connection.release();
    res.json({
      ...state[0],
      places: placesWithSpots
    });
  } catch (error) {
    console.error('Error fetching state:', error);
    res.status(500).json({ error: 'Failed to fetch state' });
  }
});

module.exports = router;
