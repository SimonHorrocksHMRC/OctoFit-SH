import mongoose, { Document, Schema } from 'mongoose';

interface ILeaderboard extends Document {
  userId: mongoose.Types.ObjectId;
  teamId?: mongoose.Types.ObjectId;
  rank: number;
  points: number;
  totalCalories: number;
  totalActivities: number;
  period: 'global' | 'weekly' | 'monthly' | 'team';
  weekStart?: Date;
  monthStart?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const leaderboardSchema = new Schema<ILeaderboard>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      default: null,
    },
    rank: {
      type: Number,
      required: true,
    },
    points: {
      type: Number,
      required: true,
    },
    totalCalories: {
      type: Number,
      required: true,
    },
    totalActivities: {
      type: Number,
      required: true,
    },
    period: {
      type: String,
      enum: ['global', 'weekly', 'monthly', 'team'],
      required: true,
    },
    weekStart: {
      type: Date,
      default: null,
    },
    monthStart: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

leaderboardSchema.index({ period: 1, rank: 1 });
leaderboardSchema.index({ userId: 1, period: 1 });
leaderboardSchema.index({ teamId: 1, period: 1 });

export const Leaderboard = mongoose.model<ILeaderboard>('Leaderboard', leaderboardSchema);
export type { ILeaderboard };
