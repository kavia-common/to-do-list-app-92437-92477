# To-Do List Frontend (React)

A responsive, accessible React app for user authentication and to-do task management.
It integrates with the Backend container via REST API and handles JWT tokens, session state, and notifications.

## Features
- User Registration, Login, Logout, Password Reset
- Account page
- Tasks: create, edit, delete, mark complete/incomplete
- JWT token handling via Authorization header
- Error/success notifications (react-hot-toast)
- Responsive modern UI with light/dark theme toggle
- Accessible forms with validation

## Setup

1) Install dependencies
   npm install

2) Configure environment
   Copy .env.example to .env and set:
   - REACT_APP_API_BASE_URL=http://localhost:4000
   - REACT_APP_SITE_URL=http://localhost:3000

3) Run development server
   npm start

Open http://localhost:3000

## API
The app expects the backend endpoints defined in Backend/interfaces/openapi.json:
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/auth/me
- POST /api/auth/request-password-reset
- POST /api/auth/reset-password
- GET  /api/tasks
- POST /api/tasks
- GET  /api/tasks/{id}
- PUT  /api/tasks/{id}
- PATCH /api/tasks/{id}
- DELETE /api/tasks/{id}

## Security Notes
- JWT is stored in localStorage for SPA practicality. For production, prefer httpOnly cookies from the backend if feasible.
- No secrets should be committed; keep .env local.

## Customization
- Theme and component styles are in src/App.css
- API client is in src/api/client.js
- Auth/session state is in src/context/AuthContext.js
