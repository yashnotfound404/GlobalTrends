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

### 1. Environment variables

- Copy the example file:
  - From project root: `.env.example` → `.env`
  - From frontend: `frontend/.env.example` → `frontend/.env` (optional; defaults are fine)
- Update at least:
  - `MONGO_URI` to point to your MongoDB (local or Atlas)
  - `CLIENT_URL` if you change the frontend dev URL

### 2. Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Run the project locally

In two separate terminals:

```bash
# Terminal 1 - backend
cd backend
npm run dev

# Terminal 2 - frontend
cd frontend
npm run dev
```

- Backend runs on `http://localhost:5000` (Express API)
- Frontend runs on `http://localhost:5173` (Vite dev server)

Ensure MongoDB is running and that `MONGO_URI` in your `.env` file is correct before starting the backend.

## API Endpoints

- POST /api/tasks
- GET /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

All responses use proper HTTP status codes and centralized error handling.
