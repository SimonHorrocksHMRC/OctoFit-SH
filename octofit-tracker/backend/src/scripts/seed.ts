/**
 * Seed the octofit_db database with test data
 * 
 * Usage: npx ts-node src/scripts/seed.ts
 */

import mongoose from 'mongoose';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { Activity } from '../models/Activity';
import { Leaderboard } from '../models/Leaderboard';
import { Workout } from '../models/Workout';

const MONGODB_URI = 'mongodb://localhost:27017/octofit_db';

async function seed() {
  try {
    console.log('🌱 Seeding the octofit_db database with test data...\n');

    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);
    console.log('✅ Existing data cleared\n');

    // Create sample users
    console.log('👥 Creating sample users...');
    const users = await User.insertMany([
      {
        username: 'john_doe',
        email: 'john@example.com',
        fullName: 'John Doe',
        bio: 'Fitness enthusiast and runner',
        totalCalories: 5200,
        totalWorkouts: 24,
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        fullName: 'Jane Smith',
        bio: 'Yoga and pilates lover',
        totalCalories: 4800,
        totalWorkouts: 20,
      },
      {
        username: 'mike_jones',
        email: 'mike@example.com',
        fullName: 'Mike Jones',
        bio: 'Gym rat, strength training',
        totalCalories: 6100,
        totalWorkouts: 28,
      },
      {
        username: 'sarah_williams',
        email: 'sarah@example.com',
        fullName: 'Sarah Williams',
        bio: 'Swimmer and triathlete',
        totalCalories: 5800,
        totalWorkouts: 26,
      },
      {
        username: 'alex_brown',
        email: 'alex@example.com',
        fullName: 'Alex Brown',
        bio: 'Cyclist and outdoor adventurer',
        totalCalories: 4500,
        totalWorkouts: 18,
      },
    ]);
    console.log(`✅ Created ${users.length} users\n`);

    // Create sample teams
    console.log('🏆 Creating sample teams...');
    const teams = await Team.insertMany([
      {
        name: 'Fitness Warriors',
        description: 'A team dedicated to pushing fitness limits',
        members: [users[0]._id, users[1]._id, users[2]._id],
        totalCalories: 16100,
        createdBy: users[0]._id,
      },
      {
        name: 'Morning Runners',
        description: 'Committed to early morning runs',
        members: [users[0]._id, users[3]._id],
        totalCalories: 11000,
        createdBy: users[0]._id,
      },
      {
        name: 'Gym Gods',
        description: 'Strength training and muscle building',
        members: [users[2]._id, users[4]._id],
        totalCalories: 10600,
        createdBy: users[2]._id,
      },
    ]);
    console.log(`✅ Created ${teams.length} teams\n`);

    // Create sample activities
    console.log('🏃 Creating sample activities...');
    const now = new Date();
    const activities = await Activity.insertMany([
      // John's activities
      {
        userId: users[0]._id,
        type: 'running',
        duration: 45,
        calories: 450,
        distance: 7.5,
        intensity: 'high',
        notes: 'Morning run at the park',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[0]._id,
        type: 'gym',
        duration: 60,
        calories: 400,
        intensity: 'moderate',
        notes: 'Upper body workout',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      // Jane's activities
      {
        userId: users[1]._id,
        type: 'yoga',
        duration: 75,
        calories: 250,
        intensity: 'low',
        notes: 'Relaxing yoga session',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[1]._id,
        type: 'walking',
        duration: 30,
        calories: 150,
        distance: 2.5,
        intensity: 'low',
        notes: 'Evening walk',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      // Mike's activities
      {
        userId: users[2]._id,
        type: 'gym',
        duration: 90,
        calories: 650,
        intensity: 'high',
        notes: 'Intense strength training',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[2]._id,
        type: 'gym',
        duration: 60,
        calories: 500,
        intensity: 'high',
        notes: 'Leg day',
        date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
      // Sarah's activities
      {
        userId: users[3]._id,
        type: 'swimming',
        duration: 60,
        calories: 600,
        distance: 2.0,
        intensity: 'high',
        notes: 'Pool training',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[3]._id,
        type: 'running',
        duration: 30,
        calories: 300,
        distance: 5.0,
        intensity: 'moderate',
        notes: 'Recovery run',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      // Alex's activities
      {
        userId: users[4]._id,
        type: 'cycling',
        duration: 90,
        calories: 750,
        distance: 35,
        intensity: 'high',
        notes: 'Mountain trail ride',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[4]._id,
        type: 'cycling',
        duration: 45,
        calories: 350,
        distance: 18,
        intensity: 'moderate',
        notes: 'Commute ride',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Created ${activities.length} activities\n`);

    // Create sample workouts
    console.log('💪 Creating sample workout templates...');
    const workouts = await Workout.insertMany([
      {
        name: 'Quick Morning Run',
        description: 'A fast-paced 30-minute running session',
        difficulty: 'beginner',
        exercises: [
          { name: '5-minute warm-up jog', sets: 1, reps: 1 },
          { name: 'Main run at tempo pace', sets: 1, reps: 1 },
          { name: '5-minute cool-down walk', sets: 1, reps: 1 },
        ],
        estimatedDuration: 30,
        estimatedCalories: 300,
        category: 'cardio',
        createdBy: users[0]._id,
      },
      {
        name: 'Full Body Gym Workout',
        description: 'Comprehensive strength training',
        difficulty: 'intermediate',
        exercises: [
          { name: 'Chest press', sets: 4, reps: 8 },
          { name: 'Back rows', sets: 4, reps: 8 },
          { name: 'Squats', sets: 4, reps: 10 },
          { name: 'Deadlifts', sets: 3, reps: 5 },
          { name: 'Bicep curls', sets: 3, reps: 10 },
        ],
        estimatedDuration: 90,
        estimatedCalories: 600,
        category: 'strength',
        createdBy: users[2]._id,
      },
      {
        name: 'Relaxing Yoga Flow',
        description: 'Gentle yoga for flexibility and relaxation',
        difficulty: 'beginner',
        exercises: [
          { name: 'Sun salutations', sets: 5, reps: 1, duration: 300 },
          { name: 'Standing poses', sets: 1, reps: 1, duration: 600 },
          { name: 'Floor poses and stretches', sets: 1, reps: 1, duration: 900 },
          { name: 'Savasana (relaxation)', sets: 1, reps: 1, duration: 300 },
        ],
        estimatedDuration: 60,
        estimatedCalories: 200,
        category: 'flexibility',
        createdBy: users[1]._id,
      },
      {
        name: 'High-Intensity Interval Training',
        description: 'HIIT workout for maximum calorie burn',
        difficulty: 'advanced',
        exercises: [
          { name: 'Jumping jacks', sets: 8, reps: 30, duration: 30 },
          { name: 'Burpees', sets: 8, reps: 15, duration: 45 },
          { name: 'Mountain climbers', sets: 8, reps: 30, duration: 30 },
          { name: 'Rest between rounds', sets: 8, reps: 1, duration: 30 },
        ],
        estimatedDuration: 30,
        estimatedCalories: 350,
        category: 'cardio',
      },
      {
        name: 'Swimming Workout',
        description: 'Full-body swimming session',
        difficulty: 'intermediate',
        exercises: [
          { name: 'Warm-up laps', sets: 1, reps: 4, duration: 300 },
          { name: 'Freestyle laps', sets: 1, reps: 8, duration: 600 },
          { name: 'Backstroke laps', sets: 1, reps: 4, duration: 300 },
          { name: 'Cool-down laps', sets: 1, reps: 2, duration: 150 },
        ],
        estimatedDuration: 60,
        estimatedCalories: 500,
        category: 'cardio',
        createdBy: users[3]._id,
      },
    ]);
    console.log(`✅ Created ${workouts.length} workout templates\n`);

    // Create sample leaderboard entries
    console.log('📊 Creating leaderboard entries...');
    const leaderboardEntries = await Leaderboard.insertMany([
      // Global leaderboard
      {
        userId: users[2]._id,
        rank: 1,
        points: 610,
        totalCalories: 6100,
        totalActivities: 28,
        period: 'global',
      },
      {
        userId: users[3]._id,
        rank: 2,
        points: 580,
        totalCalories: 5800,
        totalActivities: 26,
        period: 'global',
      },
      {
        userId: users[0]._id,
        rank: 3,
        points: 520,
        totalCalories: 5200,
        totalActivities: 24,
        period: 'global',
      },
      {
        userId: users[1]._id,
        rank: 4,
        points: 480,
        totalCalories: 4800,
        totalActivities: 20,
        period: 'global',
      },
      {
        userId: users[4]._id,
        rank: 5,
        points: 450,
        totalCalories: 4500,
        totalActivities: 18,
        period: 'global',
      },
    ]);
    console.log(`✅ Created ${leaderboardEntries.length} leaderboard entries\n`);

    console.log('🎉 Database seeding completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Teams: ${teams.length}`);
    console.log(`   - Activities: ${activities.length}`);
    console.log(`   - Workouts: ${workouts.length}`);
    console.log(`   - Leaderboard entries: ${leaderboardEntries.length}`);
    console.log('\n✨ You can now test the API endpoints!\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

// Run the seed script
seed();
