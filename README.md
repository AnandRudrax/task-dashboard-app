# Task Dashboard App

Production-style full-stack task management dashboard with role-based authentication, modern UI, charts, reports, and a Three.js visualization.

## Tech Stack
- Frontend: React + TailwindCSS + Vite
- 3D Visualization: Three.js
- Backend: Node.js + Express
- Database: PostgreSQL

## Features
- JWT Login/Register
- Roles: Admin, Manager, Worker
- Dashboard cards and productivity charts
- Interactive 3D progress ring
- Daily task workbook (add/edit/delete/complete)
- Reports APIs: daily, weekly, monthly
- Dark/Light mode, responsive layout, smooth transitions

## Project Structure
```
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── sql/
│   │   ├── schema.sql
│   │   └── sample_data.sql
│   └── package.json
└── README.md
```

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file and update values:
   ```bash
   cp .env.example .env
   ```
3. Create database and run SQL:
   ```bash
   createdb task_dashboard
   psql -d task_dashboard -f server/sql/schema.sql
   psql -d task_dashboard -f server/sql/sample_data.sql
   ```
4. Start both frontend + backend:
   ```bash
   npm run dev
   ```
5. Open:
   - Frontend: http://localhost:5173
   - Backend health: http://localhost:4000/api/health

## Demo Credentials
All sample users use password: `password123`
- admin@example.com (admin)
- manager@example.com (manager)
- worker@example.com (worker)

## API Routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/complete`
- `DELETE /api/tasks/:id` (admin, manager)
- `GET /api/reports/daily?date=YYYY-MM-DD`
- `GET /api/reports/weekly`
- `GET /api/reports/monthly`
