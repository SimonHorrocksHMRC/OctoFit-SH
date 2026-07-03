import express, { Router, Request, Response } from 'express';
import { Activity } from '../models/Activity';

const router: Router = express.Router();

/**
 * GET /api/activities
 * Retrieve all activities
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const activities = await Activity.find().populate('userId').sort({ date: -1 });
    res.json({
      message: 'Get all activities',
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

/**
 * POST /api/activities
 * Log a new activity
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId, type, duration, calories, distance, intensity, notes, date } = req.body;

    if (!userId || !type || !duration || !calories || !intensity) {
      res.status(400).json({
        error: 'Missing required fields: userId, type, duration, calories, intensity',
      });
      return;
    }

    const activity = await Activity.create({
      userId,
      type,
      duration,
      calories,
      distance,
      intensity,
      notes,
      date: date || new Date(),
    });

    res.status(201).json({
      message: 'Activity logged',
      activity,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to log activity' });
  }
});

/**
 * GET /api/activities/:id
 * Get activity by ID
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const activity = await Activity.findById(id).populate('userId');

    if (!activity) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }

    res.json({
      message: `Get activity ${id}`,
      activity,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity' });
  }
});

/**
 * GET /api/activities/user/:userId
 * Get activities for a specific user
 */
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const activities = await Activity.find({ userId }).sort({ date: -1 });

    res.json({
      message: `Get activities for user ${userId}`,
      count: activities.length,
      activities,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activities' });
  }
});

/**
 * PUT /api/activities/:id
 * Update activity by ID
 */
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const activity = await Activity.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate('userId');

    if (!activity) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }

    res.json({
      message: `Activity ${id} updated`,
      activity,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update activity' });
  }
});

/**
 * DELETE /api/activities/:id
 * Delete activity by ID
 */
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const activity = await Activity.findByIdAndDelete(id);

    if (!activity) {
      res.status(404).json({ error: 'Activity not found' });
      return;
    }

    res.json({
      message: `Activity ${id} deleted`,
      activity,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete activity' });
  }
});

export default router;
