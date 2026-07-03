import express, { Router, Request, Response } from 'express';
import { Leaderboard } from '../models/Leaderboard';

const router: Router = express.Router();

/**
 * GET /api/leaderboard
 * Get global leaderboard (top users by points/calories)
 */
router.get('/', async (req: Request, res: Response) => {
  try {
    const leaderboard = await Leaderboard.find({ period: 'global' })
      .populate('userId')
      .sort({ rank: 1 });

    res.json({
      message: 'Get global leaderboard',
      count: leaderboard.length,
      leaderboard,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

/**
 * GET /api/leaderboard/teams/:teamId
 * Get leaderboard for a specific team
 */
router.get('/teams/:teamId', async (req: Request, res: Response) => {
  try {
    const { teamId } = req.params;
    const leaderboard = await Leaderboard.find({
      period: 'team',
      teamId,
    })
      .populate('userId')
      .sort({ rank: 1 });

    res.json({
      message: `Get leaderboard for team ${teamId}`,
      count: leaderboard.length,
      leaderboard,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch team leaderboard' });
  }
});

/**
 * GET /api/leaderboard/weekly
 * Get weekly leaderboard
 */
router.get('/weekly', async (req: Request, res: Response) => {
  try {
    const leaderboard = await Leaderboard.find({ period: 'weekly' })
      .populate('userId')
      .sort({ rank: 1 });

    res.json({
      message: 'Get weekly leaderboard',
      count: leaderboard.length,
      leaderboard,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch weekly leaderboard' });
  }
});

/**
 * GET /api/leaderboard/monthly
 * Get monthly leaderboard
 */
router.get('/monthly', async (req: Request, res: Response) => {
  try {
    const leaderboard = await Leaderboard.find({ period: 'monthly' })
      .populate('userId')
      .sort({ rank: 1 });

    res.json({
      message: 'Get monthly leaderboard',
      count: leaderboard.length,
      leaderboard,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch monthly leaderboard' });
  }
});

/**
 * GET /api/leaderboard/user/:userId
 * Get user rank and position
 */
router.get('/user/:userId', async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const rank = await Leaderboard.findOne({ userId, period: 'global' }).populate(
      'userId'
    );

    if (!rank) {
      res.status(404).json({ error: 'User rank not found' });
      return;
    }

    res.json({
      message: `Get rank for user ${userId}`,
      rank,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user rank' });
  }
});

export default router;
