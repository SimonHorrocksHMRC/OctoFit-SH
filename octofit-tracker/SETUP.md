# OctoFit Tracker - Multi-Tier Application Setup

## Project Structure

```
octofit-tracker/
├── frontend/          # React 19 + Vite
└── backend/           # Node.js + Express + TypeScript
```

## Technology Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Port**: 5173
- **Scripts**:
  - `npm run dev` - Start development server
  - `npm run build` - Build for production
  - `npm run preview` - Preview production build
  - `npm run lint` - Run linter

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **Database**: MongoDB
- **Database Driver**: Mongoose
- **Port**: 8000
- **MongoDB Port**: 27017
- **Scripts**:
  - `npm run dev` - Start development server with hot reload (ts-node + nodemon)
  - `npm run build` - Compile TypeScript to JavaScript
  - `npm start` - Run compiled production code

## Dependencies

### Frontend
- react@^19.2.7
- react-dom@^19.2.7
- @vitejs/plugin-react

### Backend
- express@^5.2.1
- mongoose@^9.7.3
- typescript@^6.0.3
- @types/node
- @types/express
- ts-node (dev)
- nodemon (dev)

## Configuration Files

### Backend
- `tsconfig.json` - TypeScript configuration
- `.gitignore` - Git ignore rules
- `package.json` - Project metadata and scripts

### Frontend
- `vite.config.js` - Vite configuration
- `package.json` - Project metadata and scripts

## Getting Started

### Start Frontend
```bash
cd octofit-tracker/frontend
npm run dev
# Access at http://localhost:5173
```

### Start Backend
```bash
cd octofit-tracker/backend
npm run dev
# Server runs at http://localhost:8000
# MongoDB connection: mongodb://localhost:27017/octofit
```

## MongoDB Setup

Ensure MongoDB is running on port 27017:
```bash
# Using Docker (if available)
docker run -d -p 27017:27017 mongo:latest

# Or install MongoDB locally and start the service
mongod
```

## Build for Production

### Frontend
```bash
cd octofit-tracker/frontend
npm run build
# Output: dist/
```

### Backend
```bash
cd octofit-tracker/backend
npm run build
# Output: dist/
npm start  # Run production build
```
