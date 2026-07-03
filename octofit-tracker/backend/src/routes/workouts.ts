import express, { Router, Request, Response } from 'express';
import { Workout } from '../models/Workout';

const router: Router = express.Router();

/**
 * GET /api/workouts
 * Get all workout templates
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const workouts = await Workout.find().populate('createdBy');
    res.json({
      message: 'Get all workouts',
      count: workouts.length,
      workouts,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workouts' });
  }
});

/**
 * POST /api/workouts
 * Create a new workout template
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, exercises, difficulty, estimatedDuration, estimatedCalories, category, createdBy } =
      req.body;

    if (!name || !difficulty || !estimatedDuration || !estimatedCalories || !category) {
      res.status(400).json({
        error: 'Missing required fields: name, difficulty, estimatedDuration, estimatedCalories, category',
      });
      return;
    }

    const workout = await Workout.create({
      name,
      description,
      exercises,
      difficulty,
      estimatedDuration,
      estimatedCalories,
      category,
      createdBy,
    });

    res.status(201).json({
      message: 'Workout created',
      workout,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create workout' });
  }
});

/**
 * GET /api/workouts/:id
 * Get workout template by ID
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const workout = await Workout.findById(id).populate('createdBy');

    if (!workout) {
      res.status(404).json({ error: 'Workout not found' });
      return;
    }

    res.json({
      message: `Get workout ${id}`,
      workout,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch workout' });
  }
});

/**
 * GET /api/workouts/suggested
 * Get personalized workout suggestions
 */
router.get('/suggested', async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    
    // Simple suggestion: return random workouts
    // In production, this would use ML to personalize
    const workouts = await Workout.find().limit(5);

    res.json({
      message: 'Get suggested workouts',
      suggestions: workouts,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
});

/**
 * PUT /api/workouts/:id
 * Update workout by ID
 */
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const workout = await Workout.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate('createdBy');

    if (!workout) {
      res.status(404).json({ error: 'Workout not found' });
      return;
    }

    res.json({
      message: `Workout ${id} updated`,
      workout,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update workout' });
  }
});

/**
 * DELETE /api/workouts/:id
 * Delete workout by ID
 */
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const workout = await Workout.findByIdAndDelete(id);

    if (!workout) {
      res.status(404).json({ error: 'Workout not found' });
      return;
    }

    res.json({
      message: `Workout ${id} deleted`,
      workout,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete workout' });
  }
});

export default router;
