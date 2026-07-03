import express from 'express';
import mongoose from 'mongoose';
import usersRouter from './routes/users';
import teamsRouter from './routes/teams';
import activitiesRouter from './routes/activities';
import leaderboardRouter from './routes/leaderboard';
import workoutsRouter from './routes/workouts';

const app = express();
const PORT = 8000;
const MONGODB_URI = 'mongodb://localhost:27017/octofit_db';

// Get API base URL based on environment
function getApiBaseUrl(): string {
  const codespaceName = process.env.CODESPACE_NAME;
  const port = process.env.PORT || '8000';

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  const host = process.env.HOST || 'localhost';
  return `http://${host}:${port}`;
}

// Middleware
app.use(express.json());

// CORS Middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  next();
});

// MongoDB Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// Health and Info Routes
app.get('/', (req, res) => {
  const codespaceName = process.env.CODESPACE_NAME;
  res.json({
    message: 'Welcome to OctoFit Tracker Backend',
    apiUrl: getApiBaseUrl(),
    environment: {
      codespace: codespaceName || 'localhost',
      port: PORT,
      nodeEnv: process.env.NODE_ENV || 'development',
    },
    version: '1.0.0',
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    apiUrl: getApiBaseUrl(),
  });
});

// API Routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
    method: req.method,
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on ${getApiBaseUrl()}`);
  console.log(`Health check: ${getApiBaseUrl()}/health`);
});
