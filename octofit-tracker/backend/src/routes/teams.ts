import express, { Router, Request, Response } from 'express';
import { Team } from '../models/Team';

const router: Router = express.Router();

/**
 * GET /api/teams
 * Retrieve all teams
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const teams = await Team.find().populate('createdBy members');
    res.json({
      message: 'Get all teams',
      count: teams.length,
      teams,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

/**
 * POST /api/teams
 * Create a new team
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description, createdBy } = req.body;

    if (!name || !createdBy) {
      res.status(400).json({
        error: 'Missing required fields: name, createdBy',
      });
      return;
    }

    const team = await Team.create({
      name,
      description,
      createdBy,
      members: [createdBy],
    });

    res.status(201).json({
      message: 'Team created',
      team,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create team' });
  }
});

/**
 * GET /api/teams/:id
 * Get team by ID
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const team = await Team.findById(id).populate('createdBy members');

    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }

    res.json({
      message: `Get team ${id}`,
      team,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch team' });
  }
});

/**
 * PUT /api/teams/:id
 * Update team by ID
 */
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const team = await Team.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).populate('createdBy members');

    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }

    res.json({
      message: `Team ${id} updated`,
      team,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update team' });
  }
});

/**
 * DELETE /api/teams/:id
 * Delete team by ID
 */
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const team = await Team.findByIdAndDelete(id);

    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }

    res.json({
      message: `Team ${id} deleted`,
      team,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete team' });
  }
});

/**
 * POST /api/teams/:id/members
 * Add member to team
 */
router.post('/:id/members', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      res.status(400).json({ error: 'Missing required field: userId' });
      return;
    }

    const team = await Team.findByIdAndUpdate(
      id,
      { $addToSet: { members: userId } },
      { new: true }
    ).populate('createdBy members');

    if (!team) {
      res.status(404).json({ error: 'Team not found' });
      return;
    }

    res.status(201).json({
      message: `Member added to team ${id}`,
      team,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add member' });
  }
});

export default router;
