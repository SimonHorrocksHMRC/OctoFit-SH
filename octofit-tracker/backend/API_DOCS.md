# OctoFit Tracker API Documentation

## Base URL

The API base URL depends on the environment:
- **Local Development**: `http://localhost:8000`
- **GitHub Codespaces**: `https://{CODESPACE_NAME}-8000.app.github.dev`

## Health Check

```
GET /health
```

Returns server status and timestamp.

## Users API

### List all users
```
GET /api/users
```

### Create a new user
```
POST /api/users
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com"
}
```

### Get user by ID
```
GET /api/users/:id
```

### Update user
```
PUT /api/users/:id
Content-Type: application/json

{
  "username": "updated_username",
  "email": "newemail@example.com"
}
```

### Delete user
```
DELETE /api/users/:id
```

## Teams API

### List all teams
```
GET /api/teams
```

### Create a new team
```
POST /api/teams
Content-Type: application/json

{
  "name": "Team Name",
  "description": "Team description"
}
```

### Get team by ID
```
GET /api/teams/:id
```

### Update team
```
PUT /api/teams/:id
Content-Type: application/json

{
  "name": "Updated Team Name",
  "description": "Updated description"
}
```

### Delete team
```
DELETE /api/teams/:id
```

### Add member to team
```
POST /api/teams/:id/members
Content-Type: application/json

{
  "userId": "user_id"
}
```

## Activities API

### List all activities
```
GET /api/activities
```

### Log a new activity
```
POST /api/activities
Content-Type: application/json

{
  "userId": "user_id",
  "type": "running",
  "duration": 30,
  "calories": 300,
  "date": "2026-07-03T10:00:00Z"
}
```

### Get activity by ID
```
GET /api/activities/:id
```

### Get activities for a user
```
GET /api/activities/user/:userId
```

### Update activity
```
PUT /api/activities/:id
Content-Type: application/json
```

### Delete activity
```
DELETE /api/activities/:id
```

## Leaderboard API

### Get global leaderboard
```
GET /api/leaderboard
```

### Get team leaderboard
```
GET /api/leaderboard/teams/:teamId
```

### Get weekly leaderboard
```
GET /api/leaderboard/weekly
```

### Get monthly leaderboard
```
GET /api/leaderboard/monthly
```

### Get user rank
```
GET /api/leaderboard/user/:userId
```

## Workouts API

### List all workout templates
```
GET /api/workouts
```

### Create a new workout
```
POST /api/workouts
Content-Type: application/json

{
  "name": "Morning Run",
  "description": "A 30-minute running workout",
  "exercises": []
}
```

### Get workout by ID
```
GET /api/workouts/:id
```

### Get personalized workout suggestions
```
GET /api/workouts/suggested?userId=user_id
```

### Update workout
```
PUT /api/workouts/:id
Content-Type: application/json
```

### Delete workout
```
DELETE /api/workouts/:id
```

## Running the Server

### Development (with hot reload)
```bash
cd octofit-tracker/backend
npm run dev
```

### Production
```bash
cd octofit-tracker/backend
npm run build
npm start
```

## Environment Variables

- `CODESPACE_NAME` - GitHub Codespaces name (auto-detected for URL generation)
- `PORT` - Server port (default: 8000)
- `HOST` - Server host (default: localhost)
- `MONGODB_URI` - MongoDB connection string (default: mongodb://localhost:27017/octofit)
