import mongoose, { Document, Schema } from 'mongoose';

interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  type: string;
  duration: number; // in minutes
  calories: number;
  distance?: number; // in kilometers
  intensity: 'low' | 'moderate' | 'high';
  notes?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const activitySchema = new Schema<IActivity>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['running', 'cycling', 'swimming', 'walking', 'gym', 'yoga', 'other'],
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      min: 1,
    },
    calories: {
      type: Number,
      required: true,
      min: 0,
    },
    distance: {
      type: Number,
      default: null,
    },
    intensity: {
      type: String,
      enum: ['low', 'moderate', 'high'],
      required: true,
    },
    notes: {
      type: String,
      default: null,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Activity = mongoose.model<IActivity>('Activity', activitySchema);
export type { IActivity };
