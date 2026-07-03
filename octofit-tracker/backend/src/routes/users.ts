import express, { Router, Request, Response } from 'express';
import { User } from '../models/User';

const router: Router = express.Router();

/**
 * GET /api/users
 * Retrieve all users
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.json({
      message: 'Get all users',
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

/**
 * POST /api/users
 * Create a new user
 */
router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, fullName, bio } = req.body;
    
    if (!username || !email || !fullName) {
      res.status(400).json({
        error: 'Missing required fields: username, email, fullName',
      });
      return;
    }

    const user = await User.create({
      username,
      email,
      fullName,
      bio,
    });

    res.status(201).json({
      message: 'User created',
      user,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(409).json({ error: 'Username or email already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create user' });
    }
  }
});

/**
 * GET /api/users/:id
 * Get user by ID
 */
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({
      message: `Get user ${id}`,
      user,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

/**
 * PUT /api/users/:id
 * Update user by ID
 */
router.put('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({
      message: `User ${id} updated`,
      user,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

/**
 * DELETE /api/users/:id
 * Delete user by ID
 */
router.delete('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({
      message: `User ${id} deleted`,
      user,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
