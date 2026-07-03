# OctoFit Tracker Data Tier Documentation

## MongoDB Setup

### Connection Details
- **Host**: localhost
- **Port**: 27017
- **Database**: octofit_db
- **Connection String**: `mongodb://localhost:27017/octofit_db`

### Requirements
Ensure MongoDB is running on port 27017 before starting the backend:

```bash
# Using Docker
docker run -d -p 27017:27017 -e MONGO_INITDB_DATABASE=octofit_db mongo:latest

# Or install MongoDB locally
mongod --dbpath /path/to/data
```

## Mongoose Models

All models are located in `src/models/` and use TypeScript with strong typing.

### 1. User Model (`src/models/User.ts`)
Represents application users with their fitness profiles.

**Fields:**
- `username` (String, required, unique): User's login name
- `email` (String, required, unique): User's email
- `fullName` (String, required): User's full name
- `profilePicture` (String, optional): URL to profile image
- `bio` (String, optional): User's bio/description
- `totalCalories` (Number): Total calories burned
- `totalWorkouts` (Number): Total number of workouts
- `createdAt` (Date): Timestamp
- `updatedAt` (Date): Timestamp

### 2. Team Model (`src/models/Team.ts`)
Represents teams for competitive group activities.

**Fields:**
- `name` (String, required): Team name
- `description` (String): Team description
- `members` (ObjectId[], references User): Team members
- `totalCalories` (Number): Team's total calories
- `createdBy` (ObjectId, required, references User): Team creator
- `createdAt` (Date): Timestamp
- `updatedAt` (Date): Timestamp

### 3. Activity Model (`src/models/Activity.ts`)
Represents logged fitness activities/workouts.

**Fields:**
- `userId` (ObjectId, required, references User): User who logged activity
- `type` (String, required, enum): Activity type (running, cycling, swimming, walking, gym, yoga, other)
- `duration` (Number, required): Activity duration in minutes
- `calories` (Number, required): Calories burned
- `distance` (Number, optional): Distance in kilometers
- `intensity` (String, required, enum): Low, moderate, or high
- `notes` (String, optional): Activity notes
- `date` (Date, required): When the activity occurred
- `createdAt` (Date): Timestamp
- `updatedAt` (Date): Timestamp

### 4. Leaderboard Model (`src/models/Leaderboard.ts`)
Stores leaderboard rankings across different time periods.

**Fields:**
- `userId` (ObjectId, required, references User): User ranked
- `teamId` (ObjectId, optional, references Team): Team (for team leaderboards)
- `rank` (Number, required): User's ranking position
- `points` (Number, required): User's points
- `totalCalories` (Number, required): Total calories for period
- `totalActivities` (Number, required): Number of activities
- `period` (String, required, enum): global, weekly, monthly, or team
- `weekStart` (Date, optional): Week start date for weekly leaderboard
- `monthStart` (Date, optional): Month start date for monthly leaderboard
- `createdAt` (Date): Timestamp
- `updatedAt` (Date): Timestamp

**Indexes:**
- Composite index on `(period, rank)` for efficient leaderboard queries
- Composite index on `(userId, period)` for user-specific queries
- Composite index on `(teamId, period)` for team leaderboards

### 5. Workout Model (`src/models/Workout.ts`)
Represents workout templates and programs.

**Fields:**
- `name` (String, required): Workout name
- `description` (String): Workout description
- `difficulty` (String, required, enum): beginner, intermediate, or advanced
- `exercises` (Array of Exercise objects):
  - `name` (String): Exercise name
  - `sets` (Number): Number of sets
  - `reps` (Number): Repetitions per set
  - `duration` (Number, optional): Duration in seconds
- `estimatedDuration` (Number, required): Total workout duration in minutes
- `estimatedCalories` (Number, required): Estimated calories burned
- `category` (String, required, enum): cardio, strength, flexibility, balance, or sports
- `createdBy` (ObjectId, optional, references User): Workout creator
- `createdAt` (Date): Timestamp
- `updatedAt` (Date): Timestamp

## Seed Script

### Location
`src/scripts/seed.ts`

### Purpose
Populates the octofit_db database with realistic test data for development and testing.

### Usage

Run the seed script:
```bash
npm run seed
```

Or directly with ts-node:
```bash
npx ts-node src/scripts/seed.ts
```

### Test Data Generated

**Users (5 total):**
- john_doe - Running enthusiast
- jane_smith - Yoga/Pilates lover
- mike_jones - Strength trainer
- sarah_williams - Swimmer/Triathlete
- alex_brown - Cyclist

**Teams (3 total):**
- Fitness Warriors (3 members)
- Morning Runners (2 members)
- Gym Gods (2 members)

**Activities (10 total):**
- Various activity types with realistic data
- Distributed across users with different dates
- Mixed intensity levels

**Workouts (5 templates):**
- Quick Morning Run (Beginner, Cardio)
- Full Body Gym Workout (Intermediate, Strength)
- Relaxing Yoga Flow (Beginner, Flexibility)
- High-Intensity Interval Training (Advanced, Cardio)
- Swimming Workout (Intermediate, Cardio)

**Leaderboard Entries:**
- Global rankings for all 5 users

## API Route Integration

All route handlers have been updated to use Mongoose models and return real data from the database:

### Users API (`/api/users`)
- `GET /` - Fetch all users
- `POST /` - Create new user
- `GET /:id` - Fetch user by ID
- `PUT /:id` - Update user
- `DELETE /:id` - Delete user

### Teams API (`/api/teams`)
- `GET /` - Fetch all teams
- `POST /` - Create new team
- `GET /:id` - Fetch team by ID
- `PUT /:id` - Update team
- `DELETE /:id` - Delete team
- `POST /:id/members` - Add member to team

### Activities API (`/api/activities`)
- `GET /` - Fetch all activities (sorted by date)
- `POST /` - Log new activity
- `GET /:id` - Fetch activity by ID
- `GET /user/:userId` - Fetch activities for user
- `PUT /:id` - Update activity
- `DELETE /:id` - Delete activity

### Leaderboard API (`/api/leaderboard`)
- `GET /` - Get global leaderboard
- `GET /teams/:teamId` - Get team leaderboard
- `GET /weekly` - Get weekly leaderboard
- `GET /monthly` - Get monthly leaderboard
- `GET /user/:userId` - Get user's rank

### Workouts API (`/api/workouts`)
- `GET /` - Fetch all workouts
- `POST /` - Create new workout
- `GET /:id` - Fetch workout by ID
- `GET /suggested` - Get personalized suggestions
- `PUT /:id` - Update workout
- `DELETE /:id` - Delete workout

## Verification

To verify the data tier is working:

1. **Start MongoDB:**
   ```bash
   mongod
   ```

2. **Seed the database:**
   ```bash
   cd octofit-tracker/backend
   npm run seed
   ```

3. **Start the backend:**
   ```bash
   npm run dev
   ```

4. **Test API endpoints:**
   ```bash
   # Get all users
   curl http://localhost:8000/api/users

   # Get all activities
   curl http://localhost:8000/api/activities

   # Get global leaderboard
   curl http://localhost:8000/api/leaderboard

   # Get all workouts
   curl http://localhost:8000/api/workouts
   ```

## Best Practices

1. **Always check MongoDB connection** before running the seed script
2. **Run seed script before local development** to ensure test data exists
3. **Use Mongoose models** for all database operations (never direct MongoDB queries)
4. **Leverage population** to get related data (e.g., team members, activity creator)
5. **Use indexes** for frequently queried fields (already configured in models)

## Environment Variables

Optional environment variables in `src/scripts/seed.ts`:
- `MONGODB_URI` - Custom MongoDB connection string (defaults to localhost:27017/octofit_db)

## File Structure

```
backend/
├── src/
│   ├── models/
│   │   ├── User.ts
│   │   ├── Team.ts
│   │   ├── Activity.ts
│   │   ├── Leaderboard.ts
│   │   └── Workout.ts
│   ├── routes/
│   │   ├── users.ts
│   │   ├── teams.ts
│   │   ├── activities.ts
│   │   ├── leaderboard.ts
│   │   └── workouts.ts
│   ├── scripts/
│   │   └── seed.ts
│   └── index.ts
├── dist/ (compiled output)
└── package.json
```
