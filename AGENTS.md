# Instructions for the agent

Read this file at the start of every session. Keep it short and correct; update it when the project changes.

## Project
<!-- One or two sentences: what the app does and for whom. Link SPEC.md. -->
This repository contains the Exercise 1 lecture/student MCP server and the Lab Booking project for university students and lab staff. See `SPEC.md` for the project's scope, acceptance criteria and planned architecture.
## Commands
- Install: `npm install` (Windows PowerShell: `npm.cmd install`).
- Run: `npm start` (Node.js 22; requires `DATABASE_URL`, applies PostgreSQL migrations, and serves http://localhost:3000).
- Test: `npm test` (Windows PowerShell: `npm.cmd test`).
- Coverage: `npm run coverage` (80% overall; 100% of service-layer branches).
- MCP server: `npm run --silent mcp`

## Conventions
- MCP server code lives in `mcp-server/`.
- Use camelCase for JavaScript variables and functions.
- MCP messages use JSON-RPC 2.0.
- stdout is reserved for JSON-RPC responses.
- Debug logs and diagnostics go to stderr.
- Tool failures use `isError: true`; protocol errors use JSON-RPC error codes.
- Exercise 1 local data is stored in JSON files. Lab Booking data uses PostgreSQL (`DATABASE_URL`) and numbered migrations in `migrations/postgres/`; tests use in-memory PGlite.
- Project routes live in `src/routes/`, business rules in `src/services/`, and SQL access in `src/data/`; only the data layer writes SQL.
- Front-end files live in `public/`; tests name the acceptance-criterion ID they prove.

## Current implementation status
- Exercise 1 protocol code must remain student-authored under the course instructions: explain and review it, and have the student implement any required handler fixes.
- The course's hand-entered terminal transcript still needs student evidence. The real-agent description comparison was performed in two student-reported VS Code UI trials with the server reload confirmed; never invent results or usage counts.
- Lab Booking now uses PostgreSQL through `DATABASE_URL`; existing SQLite migrations are retained as history and the app applies only `migrations/postgres/`. The local sign-in/session flow, bookings, availability, booking/cancellation, staff dashboard, Google OAuth, Gemini suggestions, and five project MCP tools are implemented and covered. Tests use in-memory PGlite; fake Google/Gemini clients mean no provider requests are made by tests. The 55-test suite, Exercise 1 MCP conformance check, and 100% service / 80% overall coverage gates pass locally.
- Exercise 4 application code includes `/health`, safe 404/error responses, and a Node 22 Dockerfile. The student reports that Neon/Render deployment, sign-in, reservations, persistence, manual failure/rollback checks, and CI are working; the agent independently verified the public `/health` response on 2026-12-04 and measured one read-only availability flow on 2026-12-07. Selected UI screenshots are in `docs/ui/`; the main student-provided defence draft is now in `DEFENSE.md`, where the student identifies the Lab Booking MCP server as the part they understand least and need to rehearse. The screen-rendering table remains outstanding. The UI layout-shift item, waterfall screenshot and rollback duration are still open. Distinguish student-reported checks from independently observed results.
- The local `.env` is ignored and is not tracked in the current Git tree or visible refs. Never open or read it; the student handles credential changes.
- Exercise 5 is explicitly deferred by the student; leave its application and review materials unchanged unless asked to resume it.
- The project layering and model/session/coverage rules below are requirements for Lab Booking, not claims about the Exercise 1 MCP server.

## Layers
<!-- Fill in the file or folder for each layer. -->
Requests arrive two ways and both end in the same place:

- HTTP route handler → service → data access → database
- MCP tool → **the same service** → data access → database

A route handler reads the request and turns a result into a status code. A service holds the
rules and knows nothing about HTTP or about MCP. Only the data layer writes SQL. An MCP tool
that talks to the database directly is a second, unguarded way into your data: never add one.

## The model feature
<!-- Provider, env var, and the call site. -->
- The Gemini provider integration and provider name live in `src/services/geminiClient.js`; `GEMINI_API_KEY` is read there and the service calls Gemini through its injected client.
- The key comes from an environment variable and is never committed or logged.
- Every call has an 8-second timeout and a deterministic fallback, so the app still works when the provider is down or rate-limited.
- The model's output is re-checked against real data before anything is saved or shown.
- Tests never call the provider: they pass in a fake client.

## The MCP server
<!-- Where it lives and how it authenticates. -->
- Lives in `mcp-server/`, grew out of Exercise 1.
- Every tool calls a service function; none touches the data layer or the database directly.
- It carries a user, and enforces exactly the same authorization rules as the HTTP API.
- Adding a tool means adding a row to the table in `SPEC.md` too.

## Tests and coverage
- Every acceptance criterion in `SPEC.md` has an id like `AC-3`, and a test whose title contains that id.
- The coverage gate runs in CI: 100% service-layer lines, functions and branches; 80% overall lines.
- A test is evidence. Changing a test so the code passes destroys the evidence.

## Always ask before
- deleting files or folders
- editing a migration that has already run
- installing or removing dependencies
- pushing, tagging or changing CI
- anything that touches secrets or `.env`
- changing an authentication or authorization rule
- adding, renaming or removing an MCP tool
- changing a coverage threshold
- sending user data to a third-party model

## Never
- commit secrets, passwords, API keys or an OAuth client secret
- weaken or delete a test to make it pass
- lower a coverage threshold or switch off a CI job to make the build green
- add an MCP tool that reaches past the service layer
- log a prompt that contains somebody's personal data

## What the agent did that I did not ask for
- the 5 MCP tools