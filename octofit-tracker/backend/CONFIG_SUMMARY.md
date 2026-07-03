# OctoFit Tracker Backend - Codespaces & Localhost Configuration Summary

## ✅ Configuration Complete

The Node.js/Express backend is fully configured to run on **port 8000** with automatic environment detection for both **GitHub Codespaces** and **localhost** development.

## Quick Facts

| Item | Value |
|------|-------|
| **Backend Port** | 8000 |
| **Database Port** | 27017 (MongoDB) |
| **Database Name** | octofit_db |
| **API URL (Codespaces)** | `https://{CODESPACE_NAME}-8000.app.github.dev` |
| **API URL (Localhost)** | `http://localhost:8000` |
| **Environment Detection** | Automatic via `CODESPACE_NAME` |
| **CORS** | Enabled for all origins (configurable) |
| **Protocol (Codespaces)** | HTTPS (auto-provided) |
| **Protocol (Localhost)** | HTTP |

## Architecture

```
┌─────────────────────────────────────────┐
│       Frontend (React + Vite)           │
│  Port 5173                              │
└──────────────────┬──────────────────────┘
                   │
                   │ HTTP/HTTPS
                   ▼
┌─────────────────────────────────────────┐
│   Backend (Express + TypeScript)        │
│   Port 8000                             │
│  - Auto-detects Codespaces URL          │
│  - Falls back to localhost              │
└──────────────────┬──────────────────────┘
                   │
                   │ Connection String
                   ▼
┌─────────────────────────────────────────┐
│   MongoDB                               │
│   Port 27017                            │
│   Database: octofit_db                  │
└─────────────────────────────────────────┘
```

## API URL Resolution Logic

```typescript
// src/utils/apiUrl.ts

export function getApiUrl(): string {
  const codespaceName = process.env.CODESPACE_NAME;
  const port = process.env.PORT || '8000';

  if (codespaceName) {
    // GitHub Codespaces detected
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  // Localhost fallback
  const host = process.env.HOST || 'localhost';
  return `http://${host}:${port}`;
}
```

## Implementation Details

### Environment Detection
- **Automatic**: Uses `CODESPACE_NAME` environment variable
- **No configuration needed**: Works out of the box
- **Graceful fallback**: Defaults to localhost when not in Codespaces

### Endpoint Response Includes API URL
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

## API Endpoints Verified

### Configuration Endpoints
- ✅ `GET /` - Shows current API URL and environment
- ✅ `GET /health` - Health check with API URL

### User Endpoints
- ✅ `GET /api/users` - Get all users
- ✅ `POST /api/users` - Create user
- ✅ `GET /api/users/:id` - Get user by ID
- ✅ `PUT /api/users/:id` - Update user
- ✅ `DELETE /api/users/:id` - Delete user

### Activity Endpoints  
- ✅ `GET /api/activities` - Get all activities
- ✅ `POST /api/activities` - Log activity
- ✅ `GET /api/activities/:id` - Get activity by ID
- ✅ `GET /api/activities/user/:userId` - Get user activities
- ✅ `PUT /api/activities/:id` - Update activity
- ✅ `DELETE /api/activities/:id` - Delete activity

### Other Endpoints
- ✅ `GET /api/teams` - Team management
- ✅ `GET /api/leaderboard` - Leaderboard
- ✅ `GET /api/workouts` - Workout templates

## Testing the Configuration

### Current Codespaces Environment
```bash
CODESPACE_NAME: cautious-space-carnival-q7xwv655w96jf4pv4
API URL: https://cautious-space-carnival-q7xwv655w96jf4pv4-8000.app.github.dev
```

### Test Commands

**Localhost:**
```bash
# Configuration endpoint
curl http://localhost:8000/

# Health check
curl http://localhost:8000/health

# Get users
curl http://localhost:8000/api/users

# Get activities
curl http://localhost:8000/api/activities
```

**Codespaces:**
```bash
# Configuration endpoint
curl https://$CODESPACE_NAME-8000.app.github.dev/

# Health check
curl https://$CODESPACE_NAME-8000.app.github.dev/health

# Get users
curl https://$CODESPACE_NAME-8000.app.github.dev/api/users

# Get activities
curl https://$CODESPACE_NAME-8000.app.github.dev/api/activities
```

## Running the Backend

### Development Mode (Recommended)
```bash
cd octofit-tracker/backend
npm run dev
```
- Hot reload on file changes
- Uses ts-node + nodemon
- Great for development

### Production Mode
```bash
cd octofit-tracker/backend
npm run build
npm start
```
- Pre-compiled JavaScript
- Better performance
- Suitable for deployment

### Seed Database
```bash
cd octofit-tracker/backend
npm run seed
```
- Populates with test data
- 5 users, 3 teams, 10 activities, 5 workouts
- Run before testing

## Documentation Files

| File | Purpose |
|------|---------|
| `CODESPACES_CONFIG.md` | Detailed Codespaces configuration |
| `API_DOCS.md` | Complete API endpoint documentation |
| `API_EXAMPLES.md` | Request/response examples |
| `DATA_TIER.md` | Database models and schema |
| `SETUP.md` | Project setup guide |
| `verify-config.sh` | Configuration verification script |
| `test-api.sh` | API endpoint test script |

## CORS Configuration

CORS is currently enabled for all origins (suitable for development):
```typescript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});
```

**For production**, restrict to specific domains:
```typescript
const corsOptions = {
  origin: 'https://yourdomain.com',
  credentials: true
};
app.use(cors(corsOptions));
```

## Frontend Integration

Frontend can use the same API URL detection:

```typescript
import { getApiBaseUrl } from './utils/apiUrl';

const apiUrl = getApiBaseUrl();

// Use in fetch calls
fetch(`${apiUrl}/api/users`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## Deployment Checklist

- [x] Backend configured for port 8000
- [x] Codespaces automatic URL detection working
- [x] Localhost fallback configured
- [x] API URLs exposed in endpoints
- [x] CORS enabled for development
- [x] MongoDB connection string configured
- [x] All endpoints database-connected
- [x] Error handling implemented
- [x] Documentation complete

## Next Steps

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

4. **Test the endpoints:**
   ```bash
   curl http://localhost:8000/api/users | jq
   curl http://localhost:8000/api/activities | jq
   ```

5. **In Codespaces**, use the auto-detected URL from `verify-config.sh`

## Troubleshooting

### Backend won't start
- Check port 8000 is available: `lsof -i :8000`
- Verify MongoDB is running: `ps aux | grep mongod`
- Check logs for errors

### Can't connect to API
- Ensure backend is running: `npm run dev`
- Verify correct API URL (check with `./verify-config.sh`)
- Check CORS headers are sent

### Wrong API URL in Codespaces
- Verify `CODESPACE_NAME` is set: `echo $CODESPACE_NAME`
- Rebuild backend: `npm run build`
- Restart with `npm run dev`

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [GitHub Codespaces Docs](https://docs.github.com/en/codespaces)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
