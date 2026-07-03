# OctoFit Tracker API Configuration

## Overview

The backend is configured to run on **port 8000** with automatic API URL detection for both **GitHub Codespaces** and **localhost** environments.

## API URL Resolution

### Configuration Logic

The API URL is generated in `src/utils/apiUrl.ts` using the following priority:

1. **GitHub Codespaces** (if `CODESPACE_NAME` is set):
   ```
   https://{CODESPACE_NAME}-8000.app.github.dev
   ```

2. **Localhost** (default):
   ```
   http://localhost:8000
   ```

### Implementation

```typescript
// src/utils/apiUrl.ts
export function getApiUrl(): string {
  const codespaceName = process.env.CODESPACE_NAME;
  const port = process.env.PORT || '8000';

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  const host = process.env.HOST || 'localhost';
  return `http://${host}:${port}`;
}
```

## Environment Variables

### Automatic Detection
- `CODESPACE_NAME` - Automatically set by GitHub Codespaces
  - When present: Uses Codespaces public URL
  - When absent: Falls back to localhost

### Optional Configuration
- `PORT` - Server port (default: 8000)
- `HOST` - Server hostname (default: localhost)
- `NODE_ENV` - Environment (development/production)

## API Endpoints

### Root Endpoint
```
GET /
```
Returns configuration information including API URL:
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

### Health Check
```
GET /health
```
Returns server status with API URL:
```json
{
  "status": "ok",
  "timestamp": "2026-07-03T10:30:00.000Z",
  "apiUrl": "http://localhost:8000"
}
```

### Data Endpoints
- `GET /api/users` - Get all users
- `GET /api/activities` - Get all activities
- `GET /api/teams` - Get all teams
- `GET /api/workouts` - Get all workouts
- `GET /api/leaderboard` - Get global leaderboard

## Testing the Configuration

### Local Testing (Localhost)
```bash
# Test root endpoint
curl http://localhost:8000/

# Test health
curl http://localhost:8000/health

# Test users
curl http://localhost:8000/api/users

# Test activities
curl http://localhost:8000/api/activities
```

### Codespaces Testing
```bash
# Export your Codespace name
export CODESPACE_NAME="your-codespace-name"

# Test root endpoint
curl https://$CODESPACE_NAME-8000.app.github.dev/

# Test health
curl https://$CODESPACE_NAME-8000.app.github.dev/health

# Test users
curl https://$CODESPACE_NAME-8000.app.github.dev/api/users

# Test activities
curl https://$CODESPACE_NAME-8000.app.github.dev/api/activities
```

### Using the Test Script
```bash
# Make test script executable
chmod +x test-api.sh

# Run comprehensive test
./test-api.sh
```

The test script will:
1. Detect your environment (Codespaces or localhost)
2. Construct the appropriate API URL
3. Test all endpoints with curl
4. Display response counts and status

## Frontend Integration

To consume the API from the frontend, use the `getApiBaseUrl()` function:

```typescript
import { getApiBaseUrl } from './utils/apiUrl';

const apiUrl = getApiBaseUrl();

// Use in fetch calls
fetch(`${apiUrl}/api/users`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## CORS Configuration

CORS headers are configured to allow requests from any origin:
```typescript
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});
```

## Running the Server

### Development Mode (with hot reload)
```bash
npm run dev
```
- Uses nodemon + ts-node
- Watches for file changes
- Ideal for development

### Production Mode
```bash
npm run build
npm start
```
- Compiles TypeScript to JavaScript
- Runs compiled version
- Better performance

## Deployment Considerations

### GitHub Codespaces
1. Port 8000 is publicly forwarded
2. HTTPS is automatically provided
3. CODESPACE_NAME is automatically set
4. No additional configuration needed

### Localhost
1. HTTP only
2. Accessible at `http://localhost:8000`
3. Perfect for local development

## Troubleshooting

### Cannot reach API from frontend

**Issue**: Getting connection refused errors

**Solutions**:
1. Ensure MongoDB is running: `ps aux | grep mongod`
2. Check backend is running: `npm run dev`
3. Verify port 8000 is available: `lsof -i :8000`
4. Check CORS headers are being sent

### Wrong API URL in Codespaces

**Issue**: API URL shows localhost instead of Codespaces URL

**Solutions**:
1. Verify CODESPACE_NAME is set: `echo $CODESPACE_NAME`
2. Rebuild backend: `npm run build`
3. Restart backend: `npm run dev`

### MongoDB Connection Errors

**Issue**: "MongoDB connection error" in logs

**Solutions**:
1. Start MongoDB: `mongod`
2. Check MongoDB is listening on port 27017
3. Verify database exists: `mongo octofit_db`

## Performance Tips

1. **Use API URL environment variable** instead of hardcoding
2. **Cache API responses** on the frontend when appropriate
3. **Use connection pooling** for MongoDB (Mongoose does this automatically)
4. **Monitor CORS requests** - they add slight overhead

## Security Notes

- Currently CORS is open to all origins (`*`) - suitable for development
- For production, restrict CORS to specific frontend domains
- Implement authentication/authorization before production deployment
- Use HTTPS in Codespaces (automatically provided)
- Use environment variables for sensitive configuration

## Next Steps

1. ✅ Backend configured for Codespaces and localhost
2. ⏳ Test endpoints with provided test script
3. ⏳ Integrate frontend API calls with `getApiBaseUrl()`
4. ⏳ Add authentication/authorization
5. ⏳ Deploy to production with proper CORS configuration
