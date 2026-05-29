# SWS AI Document Hub

A production-quality full-stack Document Management Dashboard built for the SWS AI Technical Assessment. Employees can upload company PDFs, manage documents, receive real-time notifications, and query an AI assistant about company policies.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/document-hub run dev` — run the frontend (port 23617)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + TailwindCSS + shadcn/ui
- API: Express 5 + Socket.io
- DB: PostgreSQL + Drizzle ORM
- File uploads: Multer (PDF only, max 20MB)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI contract (source of truth)
- `lib/db/src/schema/` — Drizzle schema: documents, notifications, document_chunks
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/api-server/src/lib/ragData.ts` — Policy document chunks for RAG
- `artifacts/document-hub/src/` — React frontend
- `uploads/` — Uploaded PDF files on disk

## Architecture decisions

- Socket.io mounted at `/api/socket.io` path so it routes through the shared proxy alongside REST endpoints
- RAG uses keyword scoring over pre-seeded policy chunks in PostgreSQL; no LLM needed
- File uploads use XHR (not fetch) on the frontend to enable real progress tracking
- Notifications are persisted in PostgreSQL and also emitted via Socket.io on each upload completion
- Multer saves files to `uploads/` directory with timestamped filenames to avoid collisions

## Product

- **Document Upload**: Drag-and-drop PDF upload with per-file progress bars, status badges, and smart bulk banner for >3 files
- **Document Library**: Table of all uploaded PDFs with file size, upload date, and download button
- **Document Stats**: Dashboard cards showing total count, total size, and recent (24h) uploads
- **Notification Center**: Bell icon with unread badge; persisted notifications with mark-read, delete actions; real-time via Socket.io
- **AI Assistant**: Chat interface with suggested questions and keyword-based RAG over all 10 SWS AI policy documents

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after any OpenAPI spec change before restarting the server
- Socket.io path must be `/api/socket.io` on both server and client (routes through the shared proxy)
- The `uploads/` directory must exist at the project root; it's created automatically on server start

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
