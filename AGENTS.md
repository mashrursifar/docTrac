# Doctor Tracker — Project Instructions

## Project Overview
Doctor Tracker is a secure administrative web application for managing doctors and their patients, with dashboard analytics.

## Architecture
- Frontend: Next.js (JavaScript).
- Backend: Standalone Node.js + Express.js (JavaScript).
- Database: MongoDB with Mongoose.
- Communication: REST APIs.
- Authentication: JWT with HTTP-only cookies.
- Password hashing: bcryptjs.

**Important:** Keep the frontend and backend as separate applications. Do not move backend APIs into Next.js API routes.

## Development Rules
- Use JavaScript, not TypeScript.
- Write clean, readable, maintainable code.
- Prefer reusable components and functions.
- Avoid unnecessary dependencies.
- Follow the existing project structure and conventions.
- Do not introduce unnecessary abstractions.

## Performance Priorities
Performance is a major project requirement.
- Optimize MongoDB queries.
- Use appropriate database indexes.
- Implement efficient pagination, searching, and filtering.
- Avoid fetching unnecessary data.
- Prevent unnecessary React re-renders.
- Use server-side rendering or client-side rendering appropriately.
- Avoid unnecessary API requests.
- Keep frontend bundles lightweight.

## Security
- Protect private routes and API endpoints.
- Validate and sanitize incoming data.
- Never expose secrets or environment variables.
- Use secure HTTP-only cookies for authentication.
- Apply proper authorization checks.
- Handle authentication failures safely.

## API Guidelines
- Follow REST conventions.
- Use consistent response structures.
- Handle errors properly.
- Validate request parameters and request bodies.
- Use appropriate HTTP status codes.
- Avoid returning unnecessary database fields.

## UI/UX Guidelines
- Maintain a clean, modern, professional dashboard.
- Ensure responsive layouts.
- Use consistent colors, typography, spacing, and components.
- Provide loading, empty, and error states.
- Keep navigation simple and intuitive.

## Codex Workflow
Before making changes:
1. Inspect the relevant existing files.
2. Understand the current implementation.
3. Identify the smallest appropriate solution.
4. Check whether the change could break existing functionality.

After making changes:
1. Run relevant tests and checks.
2. Verify that existing functionality still works.
3. Report changed files and explain the changes.
4. Mention any remaining issues.

## Important Restrictions
- Do not rewrite working code without a clear reason.
- Do not change the project architecture without approval.
- Do not install dependencies without explaining why.
- Do not modify environment files or database data without permission.
- Prioritize correctness, security, and performance over unnecessary complexity.