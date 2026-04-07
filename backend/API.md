# RMS API Endpoints — Darshan University
> **Base URL:** `http://localhost:5000/api`  
> **Auth:** All protected routes require `Authorization: Bearer <token>` header  
> **Roles:** `admin` > `approver` > `user`

---

## 🔐 Auth  `/api/auth`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| POST | `/auth/register` | ❌ | — | Register a new user |
| POST | `/auth/login` | ❌ | — | Login, returns JWT token |
| GET  | `/auth/me` | ✅ | Any | Get current logged-in user |

### POST /auth/register
```json
Body: { "name": "John", "email": "john@darshan.ac.in", "password": "Pass@123" }
Response: { "token": "...", "user": { "_id", "name", "email", "role" } }
```

### POST /auth/login
```json
Body: { "email": "admin@darshan.ac.in", "password": "Admin@123" }
Response: { "token": "...", "user": { "_id", "name", "email", "role" } }
```

---

## 🏷️ Resource Types  `/api/resource-types`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/resource-types` | ✅ | Any | List all resource types |
| POST   | `/resource-types` | ✅ | admin | Create resource type |
| PUT    | `/resource-types/:id` | ✅ | admin | Update resource type |
| DELETE | `/resource-types/:id` | ✅ | admin | Delete resource type |

```json
Body (POST/PUT): { "typeName": "Classroom" }
```

---

## 🏢 Buildings  `/api/buildings`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/buildings` | ✅ | Any | List all buildings |
| POST   | `/buildings` | ✅ | admin | Create building |
| PUT    | `/buildings/:id` | ✅ | admin | Update building |
| DELETE | `/buildings/:id` | ✅ | admin | Delete building |

```json
Body (POST/PUT): { "buildingName": "Main Block", "buildingNumber": "A", "totalFloors": 4 }
```

---

## 📦 Resources  `/api/resources`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/resources` | ✅ | Any | List all resources (populated) |
| POST   | `/resources` | ✅ | admin | Create resource |
| PUT    | `/resources/:id` | ✅ | admin | Update resource |
| DELETE | `/resources/:id` | ✅ | admin | Delete resource |

```json
Body (POST/PUT): { "resourceName": "Lab 101", "resourceType": "<typeId>", "building": "<buildingId>", "capacity": 30, "floor": 1 }
```

---

## 🎛️ Facilities  `/api/facilities`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/facilities` | ✅ | Any | List all facilities |
| POST   | `/facilities` | ✅ | admin | Create facility |
| PUT    | `/facilities/:id` | ✅ | admin | Update facility |
| DELETE | `/facilities/:id` | ✅ | admin | Delete facility |

```json
Body (POST/PUT): { "facilityName": "Projector", "resource": "<resourceId>", "details": "4K Projector" }
```

---

## 🗄️ Storage  `/api/storage`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/storage/cupboards` | ✅ | Any | List all cupboards |
| POST   | `/storage/cupboards` | ✅ | admin | Create cupboard |
| GET    | `/storage/shelves` | ✅ | Any | List all shelves |
| POST   | `/storage/shelves` | ✅ | admin | Create shelf |

```json
Cupboard body: { "cupboardName": "Cupboard A", "resource": "<resourceId>", "totalShelves": 5 }
Shelf body:    { "cupboard": "<cupboardId>", "shelfNumber": 1, "capacity": 50, "description": "Top shelf" }
```

---

## 📅 Bookings  `/api/bookings`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/bookings/availability` | ✅ | Any | Check slot availability |
| GET    | `/bookings/mine` | ✅ | Any | Get my bookings |
| GET    | `/bookings` | ✅ | admin, approver | Get all bookings |
| POST   | `/bookings` | ✅ | Any | Create booking |

```json
Availability query: ?resource=<id>&startDateTime=2026-03-01T09:00:00&endDateTime=2026-03-01T11:00:00
Availability response: { "available": true/false, "message": "..." }

Booking body: { "resource": "<id>", "startDateTime": "2026-03-01T09:00:00", "endDateTime": "2026-03-01T11:00:00" }
```

---

## ✅ Approvals  `/api/approvals`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/approvals/pending` | ✅ | admin, approver | List pending bookings |
| PATCH  | `/approvals/:id` | ✅ | admin, approver | Approve or reject booking |

```json
Body: { "action": "approved" }   OR   { "action": "rejected" }
Response: Updated booking object with status changed
```

> ⚡ When a booking is **approved**, a maintenance alert is automatically created.

---

## 🔧 Maintenance  `/api/maintenance`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/maintenance` | ✅ | Any | List all maintenance records |
| POST   | `/maintenance` | ✅ | admin, approver | Create maintenance record |
| PUT    | `/maintenance/:id` | ✅ | admin, approver | Update full record |
| PATCH  | `/maintenance/:id/status` | ✅ | admin, approver | Update status only |
| DELETE | `/maintenance/:id` | ✅ | admin, approver | Delete record |

```json
Body (POST/PUT): {
  "resource": "<resourceId>",
  "maintenanceType": "Deep Cleaning",
  "scheduledDate": "2026-04-01",
  "status": "pending",
  "notes": "Optional notes"
}
PATCH body: { "status": "completed", "notes": "Done" }
```

---

## 📊 Dashboard  `/api/dashboard`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/dashboard` | ✅ | Any | Get dashboard stats |

```json
Response: {
  "totalResources": 4,
  "totalBookings": 10,
  "pendingApprovals": 2,
  "upcomingBookings": [...],
  "maintenanceAlerts": [...],
  "monthlyUsage": [{ "label": "Jan", "count": 3 }, ...]
}
```

---

## 📈 Reports  `/api/reports`

| Method | Endpoint | Auth | Role | Description |
|--------|----------|------|------|-------------|
| GET    | `/reports/resource-wise` | ✅ | admin, approver | Bookings per resource |
| GET    | `/reports/resource-type-usage` | ✅ | admin, approver | Usage by resource type |
| GET    | `/reports/maintenance-history` | ✅ | admin, approver | Full maintenance log |
| GET    | `/reports/monthly-summary` | ✅ | admin, approver | Booking counts by month |

```json
/resource-wise response:      [{ "resourceName": "Lab 101", "totalBookings": 5, "resourceId": "..." }]
/resource-type-usage response: [{ "resourceType": "Classroom", "usageCount": 8 }]
/monthly-summary response:    { "bookingSummary": [...], "maintenanceSummary": [...] }
```

---

## 🩺 Health Check

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET    | `/health` | ❌ | Server status check |

```json
Response: { "status": "ok", "service": "RMS API" }
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@darshan.ac.in | Admin@123 |
| Approver | approver@darshan.ac.in | Approver@123 |
| User | user@darshan.ac.in | User@123 |

---

## 🛡️ Error Responses

| Status | Meaning |
|--------|---------|
| 400 | Bad Request — missing or invalid fields |
| 401 | Unauthorized — no token or invalid token |
| 403 | Forbidden — insufficient role |
| 404 | Not Found |
| 409 | Conflict — e.g. booking time slot already taken |
| 500 | Internal Server Error |
