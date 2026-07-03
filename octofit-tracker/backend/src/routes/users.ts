import express, { Router } from 'express';

const router: Router = express.Router();

/**
 * GET /api/users
 * Retrieve all users
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Get all users',
    users: [],
  });
});

/**
 * POST /api/users
 * Create a new user
 */
router.post('/', (req, res) => {
  const { username, email } = req.body;
  res.status(201).json({
    message: 'User created',
    user: {
      id: '1',
      username,
      email,
    },
  });
});

/**
 * GET /api/users/:id
 * Get user by ID
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Get user ${id}`,
    user: {
      id,
      username: 'john_doe',
      email: 'john@example.com',
    },
  });
});

/**
 * PUT /api/users/:id
 * Update user by ID
 */
router.put('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `User ${id} updated`,
    user: {
      id,
      ...req.body,
    },
  });
});

/**
 * DELETE /api/users/:id
 * Delete user by ID
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  res.json({
    message: `User ${id} deleted`,
  });
});

export default router;
