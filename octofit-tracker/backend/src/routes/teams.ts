import express, { Router } from 'express';

const router: Router = express.Router();

/**
 * GET /api/teams
 * Retrieve all teams
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Get all teams',
    teams: [],
  });
});

/**
 * POST /api/teams
 * Create a new team
 */
router.post('/', (req, res) => {
  const { name, description } = req.body;
  res.status(201).json({
    message: 'Team created',
    team: {
      id: '1',
      name,
      description,
      members: [],
    },
  });
});

/**
 * GET /api/teams/:id
 * Get team by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Get team ${id}`,
    team: {
      id,
      name: 'Fitness Warriors',
      description: 'A team dedicated to fitness',
      members: [],
    },
  });
});

/**
 * PUT /api/teams/:id
 * Update team by ID
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Team ${id} updated`,
    team: {
      id,
      ...req.body,
    },
  });
});

/**
 * DELETE /api/teams/:id
 * Delete team by ID
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Team ${id} deleted`,
  });
});

/**
 * POST /api/teams/:id/members
 * Add member to team
 */
router.post('/:id/members', (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  res.status(201).json({
    message: `Member added to team ${id}`,
    member: {
      userId,
      teamId: id,
    },
  });
});

export default router;
