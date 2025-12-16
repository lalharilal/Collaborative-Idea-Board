# Collaborative Idea Board (MERN)

A mini platform for teams, clubs, or classrooms to share ideas, vote, discuss, and moderate.

## Stack
- MongoDB, Express, Node (API in `/server`)
- React + Vite (UI in `/client`)

## Getting started
1. **Backend**
   ```bash
   cd server
   npm install
   cp env.example .env        # set MONGO_URI, ADMIN_KEY, PORT
   npm run dev
   ```
   - Health check: `GET http://localhost:5000/health`
   - API base: `http://localhost:5000/api`

2. **Frontend**
   ```bash
   cd client
   npm install
   npm run dev                # starts on http://localhost:5173
   ```
   - Configure `VITE_API_URL` in `client/.env` if API is not on localhost:5000.

## API highlights
- `POST /api/ideas` create idea `{title, description, authorName?, tags?}`
- `GET /api/ideas?sort=recent|top|active&status=pending|approved|archived`
- `POST /api/ideas/:id/vote` `{ value: 1|-1, userId }`
- `POST /api/ideas/:id/comments` `{ message, authorName? }`
- Admin (header `x-admin-key`):
  - `PATCH /api/ideas/:id/status` `{ status }`
  - `DELETE /api/ideas/:id`
- `GET /api/analytics/summary` totals, top-voted, recent activity

## Frontend flows
- Post new ideas, up/down vote, add comments.
- Sort ideas by recent, top-voted, or active.
- Admin panel: provide admin key to approve/archive/delete.
- Analytics: totals, top 5 ideas, recent activity.

## Notes
- Votes require a `userId`; the UI stores one in `localStorage` and sends it with every vote. For production, replace with real auth.
- The admin key is a shared secret for moderation; rotate via env vars.

