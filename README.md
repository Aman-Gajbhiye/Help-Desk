# Help Desk Ticketing System

A MERN app where users raise support tickets and admins resolve them.

**Live demo:** https://help-desk-9kq4.onrender.com
(Free hosting, so the first load can take about a minute.)

## Features

- Signup and login with JWT and bcrypt password hashing
- Role-based access: users see their own tickets, admins see all
- Only admins can change status (Open, In Progress, Resolved), enforced on the server
- Comments on each ticket

## Tech stack

React (Vite), Ant Design, Node.js, Express, MongoDB Atlas (Mongoose), Render

## API

| Method | Route | Access |
|---|---|---|
| POST | /api/auth/signup | Public |
| POST | /api/auth/login | Public |
| GET, POST | /api/tickets | Logged in |
| PATCH | /api/tickets/:id | Admin |
| POST | /api/tickets/:id/comments | Owner or admin |

## Run locally

1. Create `server/.env` with `MONGO_URI` and `JWT_SECRET`.
2. Start the server: `cd server && npm install && node index.js`
3. In a second terminal: `cd client && npm install && npm run dev`
4. Open http://localhost:5173
