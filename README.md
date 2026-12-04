# Protect Wildlife From External Threats — Starter Website

A starter full-stack project for the Group 11 wildlife protection system. It includes a React dashboard and a Node.js/Express API with MongoDB/Mongoose support.

## What is included

- Overview dashboard with sample metrics and recent incidents
- Incident reports: list, filter, submit and update status
- IoT monitoring: water-quality readings and device status
- Alerts page
- Satellite events page (sample/demo data)
- Chat assistant UI (demo responses; connect an AI provider later)
- Express REST API and Mongoose models
- Demo mode: the backend runs with temporary in-memory sample data if `MONGO_URI` is not configured

> This is a development starter, not a production emergency-response or railway safety system. IoT/elephant detections and satellite events are sample/demo data until real hardware and trusted data sources are integrated. Never connect this prototype to railway signalling or braking equipment.

## Requirements

- Node.js 20 or later recommended
- npm
- MongoDB Atlas account (optional for first demo; required for persistent data)

## 1. Start the backend

```bash
cd backend
npm install
cp .env.example .env
# Optional: add your MongoDB Atlas URI to backend/.env
npm run dev
```

The API runs at `http://localhost:5000`. Test `http://localhost:5000/api/health`.

If `MONGO_URI` is empty, the API uses in-memory demo data. Any changes will be lost when the backend restarts.

## 2. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## MongoDB Atlas setup

1. Create a free cluster in MongoDB Atlas.
2. Create a database user and allow your development IP address in Network Access.
3. Copy the Node.js driver connection string.
4. Put it in `backend/.env` as `MONGO_URI`. Replace the username/password placeholders and URL-encode special characters in the password.
5. Restart the backend. The console should show `MongoDB connected`.

Do not commit `.env` or share database credentials.

## Main API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API status and database mode |
| GET | `/api/dashboard/stats` | Dashboard summary metrics |
| GET | `/api/reports` | List reports; supports `?status=` and `?category=` |
| POST | `/api/reports` | Submit an incident report |
| PATCH | `/api/reports/:id/status` | Update report status |
| GET | `/api/iot/readings` | List sensor readings |
| POST | `/api/iot/readings` | Submit a sensor reading |
| GET | `/api/alerts` | List alerts |
| GET | `/api/satellite/events` | List satellite demo events |
| POST | `/api/chatbot` | Demo chatbot response |

## Suggested five-member ownership

Each member should own a feature folder and contribute to all three layers (frontend, backend, database):

1. **Member 1 — Authentication & users:** frontend auth pages, Express auth routes, User model.
2. **Member 2 — Incident reporting:** report form/list, report routes, Report model and validation.
3. **Member 3 — Officer operations:** dashboard/assignments/status workflow, officer routes, Assignment/Notification models.
4. **Member 4 — IoT:** IoT screens, device/sensor APIs, Device/SensorReading models and ESP32 integration.
5. **Member 5 — AI & satellite:** chatbot/satellite screens, service routes, ChatMessage/SatelliteEvent models and external API integration.

Agree on API contracts and shared naming before changing shared files. Member 1 can coordinate integration, but every member should implement frontend, backend and database work for their feature.

## GitHub collaboration workflow

1. One member creates a **private or public** GitHub repository and pushes this starter project.
2. Add the other four members as collaborators if you want one shared repository.
3. Each member creates a feature branch, for example `feature/auth`, `feature/reports`, `feature/officer-dashboard`, `feature/iot`, `feature/ai-satellite`.
4. Each member commits and pushes their branch, then opens a Pull Request.
5. Review and merge changes into `main` only after testing.

If every member must have their **own separate repository**, each member can fork the shared repository (or create a new repository and push their own copy). A fork preserves the original project as an upstream source. For a single integrated final system, a shared repository with five feature branches is usually easier to maintain than five unrelated repositories.

## Important next steps

- Add authentication and role-based access control before exposing officer/admin operations.
- Validate and secure all incoming IoT device requests (device tokens/signatures).
- Store uploaded evidence in a file/object storage service, not directly in MongoDB documents.
- Add privacy controls for reporter identity and sensitive animal locations.
- Replace demo satellite/chatbot responses with real integrations and document their limitations.
