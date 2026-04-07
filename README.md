# Resource Management System - Darshan University (MERN)

Full-stack MERN application for managing university resources:
- Classrooms
- Labs
- Auditoriums
- Meeting halls

## Project Structure

```text
BEWT Project/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    scripts/
    package.json
    .env.example
    server.js
  back-projects RMS frontened/
    src/
      api/
      components/
      context/
      pages/
    package.json
    .env.example
```

## Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm start
```

Backend runs on: `http://localhost:5000`

## Frontend Setup

```bash
cd "back-projects RMS frontened"
npm install
copy .env.example .env
npm start
```

Frontend runs on: `http://localhost:5173`

## Default Seed Users
- Admin: `admin@darshan.ac.in` / `Admin@123`
- Approver: `approver@darshan.ac.in` / `Approver@123`
- User: `user@darshan.ac.in` / `User@123`

## Implemented Features
- JWT authentication
- Role-based authorization and route protection
- Resource type/building/resource/facility/cupboard/shelf management
- Booking with availability conflict check
- Approval workflow (approve/reject)
- Maintenance scheduling + auto maintenance alert on booking approval
- Dashboard analytics + monthly usage chart
- Reports:
  - Resource-wise booking
  - Resource type usage
  - Maintenance history
  - Monthly summary (API)

## API Base
Frontend expects: ``