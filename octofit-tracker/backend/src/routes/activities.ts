import express, { Router } from 'express';

const router: Router = express.Router();

/**
 * GET /api/activities
 * Retrieve all activities
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Get all activities',
    activities: [],
  });
});

/**
 * POST /api/activities
 * Log a new activity
 */
router.post('/', (req, res) => {
  const { userId, type, duration, calories, date } = req.body;
  res.status(201).json({
    message: 'Activity logged',
    activity: {
      id: '1',
      userId,
      type,
      duration,
      calories,
      date,
    },
  });
});

/**
 * GET /api/activities/:id
 * Get activity by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Get activity ${id}`,
    activity: {
      id,
      userId: '1',
      type: 'running',
      duration: 30,
      calories: 300,
      date: new Date().toISOString(),
    },
  });
});

/**
 * GET /api/activities/user/:userId
 * Get activities for a specific user
 */
router.get('/user/:userId', (req, res) => {
  const { userId } = req.params;
  res.json({
    message: `Get activities for user ${userId}`,
    activities: [],
  });
});

/**
 * PUT /api/activities/:id
 * Update activity by ID
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Activity ${id} updated`,
    activity: {
      id,
      ...req.body,
    },
  });
});

/**
 * DELETE /api/activities/:id
 * Delete activity by ID
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Activity ${id} deleted`,
  });
});

export default router;
