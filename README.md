# Doctor Tracker

Doctor Tracker is a secure administration dashboard for managing physician profiles, patient records, and clinic registration trends. Administrators can search and filter records, review doctor assignments, and monitor patient activity from one interface.

## Architecture

The frontend and backend are separate applications. The Next.js client renders the dashboard and calls the Express REST API with credentialed Axios requests. Express authenticates requests from an HTTP-only JWT cookie, validates incoming records, and uses Mongoose to read and write MongoDB data.

```text
Browser
  └─ Next.js client (client/)
       └─ REST requests with HTTP-only cookie
            └─ Express API (server/)
                 ├─ Authentication and admin authorization
                 ├─ Zod validation and controllers
                 └─ Mongoose models → MongoDB
```

## Technology

- **Frontend:** Next.js App Router, JavaScript, React, Tailwind CSS, TanStack Query, Axios, React Hook Form, Zod, Recharts, and Sonner.
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, and Zod.
- **Database:** MongoDB.
- **Authentication:** JWT in an HTTP-only cookie; management and dashboard APIs require an admin role.

## Local setup

### Backend

1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, `JWT_SECRET`, and the admin seed values.
2. Install backend dependencies and create the initial administrator:

   ```bash
   cd server
   npm install
   npm run seed:admin
   npm run dev
   ```

### Frontend

1. Copy `client/.env.example` to `client/.env.local`. Change `NEXT_PUBLIC_API_URL` if the API is hosted elsewhere.
2. Install and run the frontend:

   ```bash
   cd client
   npm install
   npm run dev
   ```

Open `http://localhost:3000`. For a production frontend build, run `npm run build` and then `npm start` from `client/`.

For Vercel and Render deployment steps, see [docs/deployment.md](docs/deployment.md). A Render Blueprint is provided at the repository root.

`COOKIE_SAME_SITE` defaults to `lax`. Production can keep this setting when Vercel proxies API calls to Render as described in [the deployment guide](docs/deployment.md). Direct cross-site API calls require `none` and HTTPS, and may be affected by browser third-party-cookie restrictions.

## Data flow and API

Pages use TanStack Query hooks, which call service modules backed by a shared Axios instance. The API validates inputs, applies authorization, and returns JSON responses. Query keys include list filters, and successful mutations invalidate related doctor, patient, and dashboard data.

Key endpoints include:

- Authentication: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- Dashboard: `GET /api/dashboard/stats`, `GET /api/dashboard/patients-per-doctor`, `GET /api/dashboard/registrations?period=week|month|year`
- Doctors: `GET/POST /api/doctors`, `GET/PUT/DELETE /api/doctors/:id`, `GET /api/doctors/:id/patients`
- Patients: `GET/POST /api/patients`, `PUT/DELETE /api/patients/:id`

## Technical decisions

### Separate applications with a REST boundary

The Next.js frontend and Express backend remain independently runnable and deployable. This keeps database access, authentication, and validation in the standalone API while allowing the client to evolve without moving backend endpoints into Next.js route handlers.

### HTTP-only JWT cookie and query caching

The browser cannot read the JWT because it is stored in an HTTP-only cookie. Axios sends credentials to the API, which verifies the token and admin role on protected routes. TanStack Query caches server results by filter-aware keys and invalidates related queries after mutations, reducing duplicate requests while keeping changed records current.

## Visual evidence

Desktop and mobile screenshots of the authenticated dashboard and management pages are still to be captured from a non-production environment with test data. They are not included because authenticated pages could not be opened without a test session during the audit.

## Project structure

```text
client/  Next.js frontend
server/  Express API and MongoDB models
docs/    Project specification
```
