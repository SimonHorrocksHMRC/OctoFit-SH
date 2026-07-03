import mongoose, { Document, Schema } from 'mongoose';

interface IExercise {
  name: string;
  sets: number;
  reps: number;
  duration?: number; // in seconds
}

interface IWorkout extends Document {
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  exercises: IExercise[];
  estimatedDuration: number; // in minutes
  estimatedCalories: number;
  category: string;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const exerciseSchema = new Schema<IExercise>(
  {
    name: {
      type: String,
      required: true,
    },
    sets: {
      type: Number,
      required: true,
      min: 1,
    },
    reps: {
      type: Number,
      required: true,
      min: 1,
    },
    duration: {
      type: Number,
      default: null,
    },
  },
  { _id: false }
);

const workoutSchema = new Schema<IWorkout>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    exercises: [exerciseSchema],
    estimatedDuration: {
      type: Number,
      required: true,
      min: 1,
    },
    estimatedCalories: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      enum: ['cardio', 'strength', 'flexibility', 'balance', 'sports'],
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
export type { IWorkout, IExercise };
