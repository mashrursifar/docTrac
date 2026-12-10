# Doctor Tracker

A modern, clinical administration platform for managing physicians, patient records, and clinic analytics.

## Architecture

- **Frontend (`/client`)**: Next.js 16 (App Router, JavaScript), Tailwind CSS v4, TanStack Query v5, Axios, React Hook Form + Zod, Recharts, Lucide React, Sonner.
- **Backend (`/server`)**: Node.js, Express 5, MongoDB + Mongoose, JWT authentication via HTTP-only cookies, Zod validation.

## Setup & Running Locally

### 1. Backend (`/server`)

1. Configure environment variables in `server/.env` (`MONGODB_URI`, `JWT_SECRET`, `PORT`, `CLIENT_URL`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
2. Install dependencies and start the server:
   ```bash
   cd server
   npm install
   npm run seed:admin   # optional: seed initial admin user
   npm run dev
   ```

### 2. Frontend (`/client`)

1. Configure `client/.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```
2. Install dependencies and start the Next.js development server:
   ```bash
   cd client
   npm install
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Frontend Structure (`client/src/`)

- `app/(auth)/login/` — Cookie-based admin login page with React Hook Form + Zod validation.
- `app/(dashboard)/dashboard/` — Clinical analytics dashboard (summary cards, Patients per Doctor bar chart, Registration Analytics area chart with `week`/`month`/`year` periods, Recent Registrations).
- `app/(dashboard)/doctors/` — Server-paginated doctors table with debounced search, date filtering, and Add/Edit/Delete workflows.
- `app/(dashboard)/doctors/[id]/` — Doctor profile view with assigned patients list and quick patient registration.
- `app/(dashboard)/patients/` — Server-paginated patients table with debounced search, condition & date filtering, doctor association, and Add/Edit/Delete workflows.
- `components/layout/` — `DashboardShell`, `AppSidebar` (desktop sticky + mobile drawer), `AppHeader` (breadcrumbs & session actions).
- `components/ui/` & `components/shared/` — Reusable Modern Clinical Minimalism UI primitives (`Button`, `Input`, `Select`, `Card`, `Badge`, `Dialog`, `FormField`) and data components (`DataTable`, `Pagination`, `SearchInput`, `FilterBar`, `ConfirmDialog`, `EmptyState`, `LoadingState`, `ErrorState`).
- `lib/` & `services/` & `hooks/` — Centralized Axios instance (`withCredentials: true`), TanStack Query client & key factory, API service modules, and custom query/mutation hooks.

## API Endpoints Used

- **Auth**: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- **Dashboard**: `GET /api/dashboard/stats`, `GET /api/dashboard/patients-per-doctor`, `GET /api/dashboard/registrations?period=week|month|year`
- **Doctors**: `GET /api/doctors`, `POST /api/doctors`, `GET /api/doctors/:id`, `GET /api/doctors/:id/patients`, `PUT /api/doctors/:id`, `DELETE /api/doctors/:id`
- **Patients**: `GET /api/patients`, `POST /api/patients`, `PUT /api/patients/:id`, `DELETE /api/patients/:id`
