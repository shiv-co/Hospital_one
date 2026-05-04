# Vercel Deployment Notes

## Recommended setup

Deploy the frontend and backend as two separate Vercel projects.

- Frontend project root directory: `frontend`
- Backend project root directory: repository root

This matches Vercel's current monorepo guidance: create one Vercel project per directory and set the Root Directory per project.

## Frontend

Set this environment variable in Vercel:

- `VITE_API_URL=https://your-backend-url.vercel.app/api`

Frontend SPA routing is handled by `frontend/vercel.json`, which rewrites all paths to `index.html` for React Router.

## Backend

The backend uses a Vercel function entrypoint at `api/index.js` which exports the Express app from `backend/server.js`.

Set these environment variables in the backend Vercel project:

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL=https://your-frontend-url.vercel.app`

You can add additional allowed origins as a comma-separated list in `CLIENT_URL`.

## Notes

- `app.listen()` is not used by the Vercel function entrypoint.
- The Mongo connection helper now caches the connection and throws errors instead of exiting the process.
- For local frontend development, the API client still falls back to `http://localhost:5000/api`.
