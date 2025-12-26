# PurpleMint Collaborative Workspace

Node/Express backend with Next.js frontend that delivers secure project/workspace management, realtime collaboration, and async job execution. Implements JWT auth with refresh rotation, role-based access, Redis-backed caching and pub/sub, Postgres for relational data, MongoDB for event logs, and BullMQ workers for background jobs. API is versioned under `/api/v1` with Swagger docs and Prometheus metrics exposed.

## Architecture
- Backend: Express 5, TypeORM (Postgres), Socket.IO with Redis adapter, BullMQ + worker, MongoDB via Mongoose for collaboration/job logs.
- Frontend: Next.js (App Router) client for auth, project CRUD, job submission, realtime feed via `socket.io-client`.
- Observability: Pino logging, `/api/v1/metrics` (Prometheus), Swagger at `/api/v1/docs`.
- Security: Zod validation, helmet, CORS, rate limiting, JWT + refresh rotation stored in Redis, role guard per workspace, env-driven secrets.
- Feature flags: `FEATURE_JOB_RETRY`, `FEATURE_METRICS`, `FEATURE_CACHE`.

## Prerequisites
- Node 20+ (for local dev)
- Docker + Docker Compose (for full stack)

## Running with Docker Compose
```bash
docker-compose up --build
```
Services:
- Backend: http://localhost:4000 (Swagger at `/api/v1/docs`, metrics at `/api/v1/metrics`)
- Frontend: http://localhost:3000
- Datastores: Postgres, Mongo, Redis
- Worker: consumes BullMQ queue and persists job results/logs

## Local development (without containers)
```bash
# Backend
cd backend
cp env.example .env   # adjust secrets/urls
npm install
npm run dev           # API + websocket
npm run worker        # background jobs

# Frontend
cd ../frontend
cp env.example .env
npm install
npm run dev
```

## Testing
```bash
cd backend
npm test              # uses sqlite + mocked Redis for fast runs
```

## API highlights
- Auth: `/api/v1/auth/register | /login | /refresh | /me` (JWT + refresh, rate limited)
- Workspaces: create/list, invite collaborators, update roles.
- Projects: CRUD scoped to workspace with Redis caching.
- Jobs: enqueue background work `/api/v1/jobs` with retries, fetch status `/api/v1/jobs/:id`.
- Health & observability: `/api/v1/health`, `/api/v1/metrics`, `/api/v1/docs`.
- Realtime: Socket.IO connect to `ws://localhost:4000`, emit `join_workspace`, `leave_workspace`, `file_change`, `cursor_update`.

## Frontend usage
- Visit `/login` to authenticate (tokens stored locally).
- `/dashboard` for workspace selection, project creation, job submission, and live event feed.
- Serverless sample: `/api/ping`.

## CI/CD
GitHub Actions workflow runs lint, build, and tests for backend and frontend on push/PR to main/master.

