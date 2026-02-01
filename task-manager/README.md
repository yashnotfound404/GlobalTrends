# Task Manager

Full-stack Task Management web application built with React (Vite), Node.js, Express, and MongoDB.

## Tech Stack

- Frontend: React (Vite), JavaScript (ES6+), CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose

## Project Structure

- backend/
  - models/
  - routes/
  - controllers/
  - middleware/
  - app.js
  - server.js
- frontend/
  - src/
    - components/
    - App.jsx
    - main.jsx
  - index.html
  - package.json
- .env

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Ensure MongoDB is running locally and that the MONGO_URI in the root .env file is correct.

## API Endpoints

- POST /api/tasks
- GET /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

All responses use proper HTTP status codes and centralized error handling.
