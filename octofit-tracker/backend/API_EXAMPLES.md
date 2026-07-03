# OctoFit Tracker - API Configuration Examples

## Environment Detection

### GitHub Codespaces Environment
```bash
$ echo $CODESPACE_NAME
cautious-space-carnival-q7xwv655w96jf4pv4

$ API_URL="https://cautious-space-carnival-q7xwv655w96jf4pv4-8000.app.github.dev"
```

### Localhost Environment
```bash
$ API_URL="http://localhost:8000"
```

## Configuration Endpoint

### Request
```bash
curl http://localhost:8000/
```

Or in Codespaces:
```bash
curl https://$CODESPACE_NAME-8000.app.github.dev/
```

### Response (Localhost)
```json
{
  "message": "Welcome to OctoFit Tracker Backend",
  "apiUrl": "http://localhost:8000",
  "environment": {
    "codespace": "localhost",
    "port": 8000,
    "nodeEnv": "development"
  },
  "version": "1.0.0"
}
```

### Response (Codespaces)
```json
{
  "message": "Welcome to OctoFit Tracker Backend",
  "apiUrl": "https://cautious-space-carnival-q7xwv655w96jf4pv4-8000.app.github.dev",
  "environment": {
    "codespace": "cautious-space-carnival-q7xwv655w96jf4pv4",
    "port": 8000,
    "nodeEnv": "development"
  },
  "version": "1.0.0"
}
```

## Health Check Endpoint

### Request
```bash
curl http://localhost:8000/health
```

### Response
```json
{
  "status": "ok",
  "timestamp": "2026-07-03T10:30:45.123Z",
  "apiUrl": "http://localhost:8000"
}
```

## Users Endpoint

### Get All Users

**Request:**
```bash
curl http://localhost:8000/api/users
```

**Response (after seeding):**
```json
{
  "message": "Get all users",
  "count": 5,
  "users": [
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j0k",
      "username": "john_doe",
      "email": "john@example.com",
      "fullName": "John Doe",
      "bio": "Fitness enthusiast and runner",
      "totalCalories": 5200,
      "totalWorkouts": 24,
      "createdAt": "2026-07-03T10:00:00.000Z",
      "updatedAt": "2026-07-03T10:00:00.000Z"
    },
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j0l",
      "username": "jane_smith",
      "email": "jane@example.com",
      "fullName": "Jane Smith",
      "bio": "Yoga and pilates lover",
      "totalCalories": 4800,
      "totalWorkouts": 20,
      "createdAt": "2026-07-03T10:00:00.000Z",
      "updatedAt": "2026-07-03T10:00:00.000Z"
    }
  ]
}
```

### Create a User

**Request:**
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alex_new",
    "email": "alex@example.com",
    "fullName": "Alex New",
    "bio": "New user"
  }'
```

**Response:**
```json
{
  "message": "User created",
  "user": {
    "_id": "667a1b2c3d4e5f6g7h8i9j0m",
    "username": "alex_new",
    "email": "alex@example.com",
    "fullName": "Alex New",
    "bio": "New user",
    "totalCalories": 0,
    "totalWorkouts": 0,
    "createdAt": "2026-07-03T10:30:00.000Z",
    "updatedAt": "2026-07-03T10:30:00.000Z"
  }
}
```

### Get User by ID

**Request:**
```bash
curl http://localhost:8000/api/users/667a1b2c3d4e5f6g7h8i9j0k
```

**Response:**
```json
{
  "message": "Get user 667a1b2c3d4e5f6g7h8i9j0k",
  "user": {
    "_id": "667a1b2c3d4e5f6g7h8i9j0k",
    "username": "john_doe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "bio": "Fitness enthusiast and runner",
    "totalCalories": 5200,
    "totalWorkouts": 24,
    "createdAt": "2026-07-03T10:00:00.000Z",
    "updatedAt": "2026-07-03T10:00:00.000Z"
  }
}
```

## Activities Endpoint

### Get All Activities

**Request:**
```bash
curl http://localhost:8000/api/activities
```

**Response (after seeding):**
```json
{
  "message": "Get all activities",
  "count": 10,
  "activities": [
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j1a",
      "userId": {
        "_id": "667a1b2c3d4e5f6g7h8i9j0k",
        "username": "john_doe",
        "email": "john@example.com",
        "fullName": "John Doe"
      },
      "type": "running",
      "duration": 45,
      "calories": 450,
      "distance": 7.5,
      "intensity": "high",
      "notes": "Morning run at the park",
      "date": "2026-07-02T07:00:00.000Z",
      "createdAt": "2026-07-03T10:00:00.000Z",
      "updatedAt": "2026-07-03T10:00:00.000Z"
    },
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j1b",
      "userId": {
        "_id": "667a1b2c3d4e5f6g7h8i9j0l",
        "username": "jane_smith",
        "email": "jane@example.com",
        "fullName": "Jane Smith"
      },
      "type": "yoga",
      "duration": 75,
      "calories": 250,
      "intensity": "low",
      "notes": "Relaxing yoga session",
      "date": "2026-07-02T18:00:00.000Z",
      "createdAt": "2026-07-03T10:00:00.000Z",
      "updatedAt": "2026-07-03T10:00:00.000Z"
    }
  ]
}
```

### Log a New Activity

**Request:**
```bash
curl -X POST http://localhost:8000/api/activities \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "667a1b2c3d4e5f6g7h8i9j0k",
    "type": "cycling",
    "duration": 60,
    "calories": 550,
    "distance": 25,
    "intensity": "high",
    "notes": "Evening bike ride",
    "date": "2026-07-03T18:00:00.000Z"
  }'
```

**Response:**
```json
{
  "message": "Activity logged",
  "activity": {
    "_id": "667a1b2c3d4e5f6g7h8i9j2c",
    "userId": "667a1b2c3d4e5f6g7h8i9j0k",
    "type": "cycling",
    "duration": 60,
    "calories": 550,
    "distance": 25,
    "intensity": "high",
    "notes": "Evening bike ride",
    "date": "2026-07-03T18:00:00.000Z",
    "createdAt": "2026-07-03T10:35:00.000Z",
    "updatedAt": "2026-07-03T10:35:00.000Z"
  }
}
```

### Get Activities for a User

**Request:**
```bash
curl http://localhost:8000/api/activities/user/667a1b2c3d4e5f6g7h8i9j0k
```

**Response:**
```json
{
  "message": "Get activities for user 667a1b2c3d4e5f6g7h8i9j0k",
  "count": 2,
  "activities": [
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j1a",
      "userId": "667a1b2c3d4e5f6g7h8i9j0k",
      "type": "running",
      "duration": 45,
      "calories": 450,
      "distance": 7.5,
      "intensity": "high",
      "notes": "Morning run at the park",
      "date": "2026-07-02T07:00:00.000Z"
    },
    {
      "_id": "667a1b2c3d4e5f6g7h8i9j2c",
      "userId": "667a1b2c3d4e5f6g7h8i9j0k",
      "type": "cycling",
      "duration": 60,
      "calories": 550,
      "distance": 25,
      "intensity": "high",
      "notes": "Evening bike ride",
      "date": "2026-07-03T18:00:00.000Z"
    }
  ]
}
```

## Error Responses

### 404 - Not Found

**Request:**
```bash
curl http://localhost:8000/api/users/invalid-id
```

**Response:**
```json
{
  "error": "User not found"
}
```

### 400 - Bad Request

**Request:**
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "incomplete"
  }'
```

**Response:**
```json
{
  "error": "Missing required fields: username, email, fullName"
}
```

### 409 - Conflict

**Request:**
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "fullName": "John"
  }'
```

**Response (if user already exists):**
```json
{
  "error": "Username or email already exists"
}
```

## Testing with curl

### Localhost Testing
```bash
# Start backend
npm run dev

# In another terminal, test endpoints
curl http://localhost:8000/api/users | jq
curl http://localhost:8000/api/activities | jq
```

### Codespaces Testing
```bash
# The script automatically detects Codespaces
export API_BASE="https://cautious-space-carnival-q7xwv655w96jf4pv4-8000.app.github.dev"

curl $API_BASE/api/users | jq
curl $API_BASE/api/activities | jq
```

### Pretty-print JSON
```bash
# Install jq if needed
brew install jq  # macOS
apt-get install jq  # Ubuntu/Debian

# Test with pretty-printed output
curl http://localhost:8000/api/users | jq
```

## Additional Resources

- See [API_DOCS.md](API_DOCS.md) for complete endpoint documentation
- See [DATA_TIER.md](DATA_TIER.md) for model and schema information
- See [CODESPACES_CONFIG.md](CODESPACES_CONFIG.md) for configuration details
