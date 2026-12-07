# Defence notes

## What it does

Lab Booking is a web application that lets students find available workstations,
book one-hour slots and manage their reservations. Lab staff can manage
workstations and view bookings; students can also request Gemini suggestions
and use booking features through MCP.

## The three files I will open

1. `src/services/bookingService.js`, because it contains the main rules for
   permissions, dates, booking limits, conflicts and cancellation.
2. `src/routes/bookingRoutes.js`, because it shows how HTTP requests are
   authenticated and handed to services instead of running SQL in the route.
3. `mcp-server/labBookingServer.js`, because it shows how MCP tools reuse the
   same application services without duplicating booking rules.

## Decisions I can defend

- **Stack:** I chose Node.js and Express for the backend so JavaScript can be
  used on both the frontend and backend. I used plain HTML, CSS and JavaScript
  instead of React because the current interface does not justify a frontend
  framework. PostgreSQL provides persistent storage through Neon, and Render
  hosts the web application. I would reconsider a framework if the interface
  needed substantially more complex interactions.

- **Where the rules live:** Business rules belong in the service layer, not
  directly in HTTP routes or frontend scripts. That lets the HTTP API and MCP
  tools share validation and permission checks. Repositories own SQL, and
  PostgreSQL adds a final integrity check against overlapping active bookings.
  I would add more service modules if the business logic became more complex.

- **Authentication and authorization:** The application supports local
  authentication and Google OAuth. Local passwords are stored as salted scrypt
  hashes. Session tokens are random; only their SHA-256 hashes are stored in
  the database. The session cookie is HttpOnly and SameSite=Lax, and is Secure
  in production. Authentication identifies a user; authorization determines
  which operations that user may perform. I chose server-side sessions rather
  than JWTs because the application already uses a database and does not need
  stateless authentication. I would reconsider this if the system became a
  distributed application with independent services.

- **The model, and why that one:** Gemini 2.5 Flash is the default model
  (overridable with `MODEL_NAME`). The feature matches a suitable workstation
  to a requested activity and date. The request includes current free-slot
  details such as workstation, lab, location and time, but not the user's name,
  email, account ID or booking history.

  The service checks that the returned slot is one of the currently available
  slots. If Gemini fails, returns an invalid answer or exceeds the
  eight-second timeout, the application uses the first matching available
  slot as a deterministic fallback. The model never creates a booking. I
  would consider another model if this one became too expensive, unreliable or
  unsuitable. The exact cost per request has not been measured.

- **What the MCP server exposes, and what it deliberately does not:** The Lab
  Booking MCP server provides five tools: `list_free_slots`, `my_bookings`,
  `book_slot`, `cancel_booking` and `suggest_slot`. Each call resolves the
  configured token to an active user session and then uses the same services
  as the web application. The tools do not provide direct database access,
  arbitrary SQL execution or staff-administration operations. I chose
  specific operations rather than unrestricted database access for security
  and consistency. The MCP server is a separate process; the Render deployment
  is the HTTP application, not a remotely hosted MCP endpoint.

- **The database shape:** The main PostgreSQL tables are `users`, `sessions`,
  `labs`, `workstations` and `bookings`. Google identities are stored
  separately in `oauth_accounts`. A lab can contain several workstations, and
  a user can have several bookings. Each booking references one user and one
  workstation and stores its start, end and status.

  I chose a relational database because these entities have clear
  relationships and need consistent updates. Foreign keys, constraints and a
  database trigger help maintain integrity and prevent overlapping active
  bookings.

## How I know it works

Automated tests are named after the acceptance criteria in `SPEC.md`:

- AC-1, AC-13, AC-14 and AC-17 cover local and Google authentication,
  unauthenticated access and session behaviour.
- AC-2 through AC-7 cover availability, booking creation, conflicts, booking
  limits, cancellation and ownership.
- AC-8 and AC-9 cover staff permissions and access to booking data.
- AC-10, AC-11 and AC-18 through AC-22 cover model suggestions, validation
  and fallback behaviour.
- AC-12 covers MCP tool registration, session validation and consistency with
  the HTTP services.
- AC-15 and AC-16 cover the student's booking list and deleted demo bookings
  not being recreated; AC-23 covers the PostgreSQL migration and backfill.

Tests use in-memory PGlite for database operations and fake Google and Gemini
clients, so they do not depend on external providers. The latest recorded
`npm.cmd run coverage` on 2026-12-07 passed all 55 tests. Service-layer line,
function and branch coverage was 100%; overall line coverage was 91.98%
(94.81% branches and 92.09% functions). Coverage shows which code ran; it
does not prove the application is free of bugs. I should rerun the command
before the defence.

I also checked the deployed application manually, including sign-in, booking
creation, persistence after redeployment, keyboard navigation, responsive
layouts and user permissions. Selected screenshots are linked in `docs/UI.md`,
and deployment observations are in `READINESS.md`.

## What is wrong with it

1. Credential management and rotation remain my responsibility. The local
   environment file is ignored and is not tracked in the current Git tree or
   visible refs; if a secret is exposed through another channel, I must revoke
   and rotate it.
2. The screenshot set is selective, not a complete record of all four states
   on every route. The screen-rendering table still needs to be written, layout
   shift has not been measured, and the waterfall screenshot and exact Render
   rollback duration are missing.
3. No production load or concurrency test is documented. Automated tests
   cover overlapping bookings, but the deployed Render/Neon setup has not
   been tested with a large number of simultaneous users.
4. The exact cost of a Gemini request has not been measured because the
   application does not record token usage.

## The thing in this repository I did not write and cannot explain

The Lab Booking MCP server and its five tools are the part of this repository
I understand least. They were added by the agent even though MCP tools were
not part of my original request, so I did not design them myself. My current
understanding is that the server resolves its configured session token to an
active user and routes each JSON-RPC `tools/call` to an existing application
service. It does not issue SQL or implement separate booking rules. Before
the defence, I need to trace `list_free_slots` from session validation through
the service and repository to the MCP response, and explain how errors are
returned.
