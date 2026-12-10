# Doctor Tracker

Doctor Tracker is a secure clinical administration dashboard that helps clinic administrators manage physician profiles, patient records, and doctor assignments in one place. It also summarizes registration activity and patient distribution so staff can review clinic operations without switching between separate tools.

## Visual evidence

### Desktop

The dashboard brings clinic metrics and registration trends together, while the directory views support searching and managing doctors and patients.

| Dashboard | Doctor directory |
| --- | --- |
| ![Doctor Tracker dashboard on desktop](public/screenshots/dashboard.png) | ![Doctor directory on desktop](public/screenshots/doctor.png) |

![Patient directory on desktop](public/screenshots/patient.png)

### Mobile

The mobile screenshots show the sign-in page and the doctor and patient registration forms at phone width.

| Sign in | Register a doctor | Register a patient |
| --- | --- | --- |
| ![Doctor Tracker mobile sign-in screen](public/screenshots/login_mobile.jpeg) | ![Doctor registration form on mobile](public/screenshots/regDoctorMobile.jpeg) | ![Patient registration form on mobile](public/screenshots/registerPatientMobile.jpeg) |

The screenshots use sample records for demonstration; do not use real patient information in screenshots shared publicly.

## Technology

- **Frontend:** Next.js App Router, React, JavaScript, Tailwind CSS, TanStack Query, Axios, React Hook Form, Zod, Recharts, and Sonner.
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, and Zod.
- **Database:** MongoDB.
- **Authentication:** An HTTP-only JWT cookie; doctor, patient, and dashboard routes require an administrator session.

## System architecture

The browser renders the Next.js frontend, which calls the separately deployed Express REST API using credentialed Axios requests. Express parses the request and cookie, authenticates and authorizes protected routes, validates input, and passes work to controllers. Controllers use Mongoose models to query or update MongoDB, then return JSON for the frontend to display. TanStack Query caches API results and refreshes related views after successful changes.

```text
Administrator browser
  └─ Next.js frontend (client/)
       └─ Axios REST request + HTTP-only session cookie
            └─ Express API (server/)
                 ├─ Authentication and admin authorization
                 ├─ Request validation and route controllers
                 └─ Mongoose models
                      └─ MongoDB
```

The applications remain separate: the Express API owns database access and API routes, while the Next.js application owns the user interface. For production, the included Vercel rewrite can proxy browser `/api` requests to the independently hosted API; deployment details are in [docs/deployment.md](docs/deployment.md).

## Technical decisions

### 1. Keep the API as a separate Express application

The backend stays in `server/` instead of moving into Next.js route handlers. This gives authentication, validation, and database access one clear home and lets the frontend and API run and deploy independently. The REST boundary also keeps the browser-facing client from coupling directly to Mongoose models.

### 2. Use an HTTP-only JWT cookie and TanStack Query

The API issues the JWT in an HTTP-only cookie, so browser JavaScript cannot read the token. Credentialed Axios requests send the cookie, and Express middleware verifies the token and administrator role before protected operations. On the data side, TanStack Query keys include list filters and mutations invalidate affected doctor, patient, or dashboard queries. This avoids unnecessary repeat requests while ensuring that changed data is fetched again.

## Local setup

### Prerequisites

- Node.js and npm
- A MongoDB database, local or hosted, whose connection string is available to the API

### 1. Configure the backend

Copy `server/.env.example` to `server/.env`, then set `MONGODB_URI`, a long random `JWT_SECRET`, and the administrator seed values. `PORT`, `CLIENT_URL`, and `COOKIE_SAME_SITE` have local development defaults in the example.

```bash
cd server
npm install
npm run seed:admin
npm run dev
```

The seed command creates the administrator specified by `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`; it leaves an existing account with that email unchanged. Keep `.env` files private and use a unique, strong administrator password.

### 2. Configure the frontend

In a second terminal, copy `client/.env.example` to `client/.env.local`. The default `NEXT_PUBLIC_API_URL` points to the local API; change it if the API runs elsewhere.

```bash
cd client
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with the administrator credentials created in the backend step. The API health endpoint is available at [http://localhost:5000/api/health](http://localhost:5000/api/health).

Both applications have their own `.env.example` file because they are separate services: [backend environment template](server/.env.example) and [frontend environment template](client/.env.example). Do not commit `server/.env` or `client/.env.local`.

## API overview

- **Authentication:** `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- **Dashboard:** `GET /api/dashboard/stats`, `GET /api/dashboard/patients-per-doctor`, `GET /api/dashboard/registrations?period=week|month|year`
- **Doctors:** `GET/POST /api/doctors`, `GET/PUT/DELETE /api/doctors/:id`, `GET /api/doctors/:id/patients`
- **Patients:** `GET/POST /api/patients`, `PUT/DELETE /api/patients/:id`
- **Health:** `GET /api/health`

Doctor, patient, and dashboard endpoints require an authenticated administrator. For production deployment instructions, see [docs/deployment.md](docs/deployment.md).

## Project structure

```text
client/                 Next.js frontend
server/                 Express API, controllers, models, and tests
public/screenshots/      README UI screenshots
docs/                    Deployment guide and project documentation
```
