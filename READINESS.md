# Lab Booking · Production readiness

This report distinguishes my manual observations from automated checks and from
anything the agent independently verified. I will add the requested screenshots
after completing this draft.

## 1. Live URL and how to verify it

- **Live URL:** https://webdev-erasmus3il-charles.onrender.com
- **Observation:** I deployed the application on Render, signed in, created
  reservations and confirmed that reservation data persisted after a redeploy.
  The application was working during my manual checks.
- **How I checked:** I used the live site myself to sign in, create a
  reservation, redeploy the service and confirm the reservation remained.
  Separately, the agent requested `GET /health` on 2026-12-04 and received
  HTTP 200 with `{"status":"ok","db":"ok"}`. The agent did not perform the
  browser or persistence checks.

## 2. Environment variables

| Variable | Purpose | Classification and production handling |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection to Neon; required for the web app. | Secret; configured in Render's environment settings. |
| `PUBLIC_BASE_URL` | Public origin used to construct the Google OAuth callback. | Public URL; configured to the Render HTTPS address. |
| `GOOGLE_CLIENT_ID` | Identifies the Google OAuth client. | Client identifier; configured in Render when Google sign-in is enabled. |
| `GOOGLE_CLIENT_SECRET` | Authenticates the server to Google during OAuth. | Secret; configured in Render, never committed. |
| `GEMINI_API_KEY` | Authenticates Gemini suggestion requests. | Secret; configured in Render, never committed. |
| `MODEL_NAME` | Optional Gemini model override; defaults to `gemini-2.5-flash`. | Configuration, not a secret. |
| `PORT` | HTTP listening port. | Supplied by the hosting platform; the app defaults to 3000 locally. |
| `NODE_ENV` | Enables production cookie behavior. | Set to production by the Docker image. |
| `SEED_STUDENT_EMAIL` | Optional local/demo student account; must be paired with its password. | Personal account identifier; do not put real student data in the repository. |
| `SEED_STUDENT_PASSWORD` | Optional local/demo student password; must be paired with its email. | Secret; do not commit. |
| `MCP_TOKEN` | Session token used only when starting the separate Lab Booking MCP process. | Secret; not needed by the Render web service. |

- **How I checked:** I reviewed `.env.example` and the environment reads in
  `src/`. I entered provider credentials in Render myself; their values are
  intentionally not recorded in this report or repository. The tests verify
  that the app refuses to start without `DATABASE_URL`.

## 3. What happens when things fail

- **Observation:** My manual checks of the expected failure responses passed.
  A database that cannot be reached makes `/health` return HTTP 503 with
  `{"status":"error","db":"down"}`; a healthy database returns HTTP 200.
  Malformed JSON is rejected with HTTP 400, an unauthenticated API request is
  rejected with HTTP 401, and an unknown path returns HTTP 404. The app does
  not return stack traces to the user.
- **Deployment observation:** I checked a rollback on Render and confirmed the
  prior working version returned. I did not record its elapsed time in this
  report.
- **How I checked:** I performed the failure and rollback checks myself in the
  Codespace/Render and observed the responses and site behavior. The automated
  `test/server.test.js` tests also exercise `/health`, malformed JSON, unknown
  paths and generic errors. The agent independently verified the healthy
  `/health` response, but did not observe my manual failure or rollback checks.

## 4. Four states of one screen

- **Screen checked:** Find a workstation (`/availability`).
- **Observation:** I checked the loading, available-results, no-available-slots
  and error states. The page communicates the result and remains usable.
- **How I checked:** I exercised these states myself on the deployed
  application. I will add screenshots of the states under `docs/ui/`.

## 5. Request waterfall

- **Observation:** I inspected the browser Network panel and confirmed the
  availability data is requested after the page loads. I did not record the
  exact request count or the total “Finish” time in the information available
  for this report.
- **How I checked:** I used the browser developer tools on the deployed site.
  I will add the measured request count, total time and a waterfall screenshot
  when I add the remaining evidence.

## 6. Security basics checked

- **Observation:** My manual checks confirmed that a signed-in student can see
  their own bookings but cannot access or cancel another student's booking.
  The application uses hashed session identifiers, HttpOnly session cookies,
  and does not expose stack traces in error responses.
- **How I checked:** I tested the deployed app with separate user sessions
  myself. The ownership and authentication rules are also covered by automated
  tests, including the HTTP 403 ownership check. No real credentials are
  included in this repository.

## 7. Known gaps, ranked by risk

1. **Evidence is not fully attached yet (submission risk).** The UI screenshots
   and waterfall capture are still to be added. The exact request count, total
   waterfall time, and Render rollback duration are not recorded here. The
   contrast-tool measurement, touch-target measurement, typography-token
   decision, no-layout-shift evidence and dark-mode decision are also not
   complete in `docs/UI.md`. The screen-rendering table in `SPEC.md` is still
   for me to write, as required by the exercise.
   **How I checked:** I reviewed this report, `docs/UI.md` and `SPEC.md`; the
   evidence and student-authored table are still pending.
2. **No production load or concurrency test is documented (availability and
   booking-conflict risk).** Automated tests cover overlapping bookings, but
   that is not a load test of the deployed Render/Neon setup.
   **How I checked:** I reviewed the test suite and the manual results recorded
   for this deployment; neither provides production load-test results.
3. **The project MCP server is a separate process, not part of the Render web
   service (integration/deployment risk).** Its shared-service behavior and
   authorization are tested, but I have not recorded a separately hosted,
   remotely reachable production MCP endpoint.
   **How I checked:** I reviewed `mcp-server/labBookingServer.js` and the Render
   web-service configuration; the MCP server uses its own process and token.
4. **The exact cost of a Gemini suggestion is not measured (cost uncertainty).**
   The service does not record token usage per request, so this report does not
   claim an exact dollar amount.
   **How I checked:** I reviewed the Gemini request code and the available
   manual results; no per-request token count was supplied or logged.

## 8. Model feature

- **Provider and model:** Gemini, using `gemini-2.5-flash` by default.
- **What leaves the app:** the selected activity, date, and current available
  slot details: workstation and lab names/descriptions/location, slot
  identifiers and times. The request does not include the user's name, email,
  account ID or booking history.
- **Cost per request:** Not measured. The application does not store token
  usage, and I did not record the input/output token counts needed to calculate
  a request-specific price. Check [Google's Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
  on the date of submission before quoting a dollar estimate.
- **When Gemini is unavailable:** the request has an eight-second timeout. The
  service validates the suggested slot against current availability and uses
  the first matching free slot as a deterministic fallback; it never creates a
  booking automatically.
- **Observation:** I checked the suggestion feature and its failure/fallback
  behavior manually; the normal availability and booking flow remained usable.
- **How I checked:** I tried the feature on the deployed site. Automated
  provider tests use fake clients, so they do not make real Gemini requests.
  I will add the requested screenshots showing the thinking and failure states.

## 9. MCP

- **Tools:** `list_free_slots`, `my_bookings`, `book_slot`, `cancel_booking` and
  `suggest_slot`.
- **Who may call them:** a valid, active session is required. Students may use
  the student booking tools. Students and staff may list free slots; staff
  cannot book, cancel or request a student suggestion.
- **Data path:** the MCP tools call the same application services as HTTP and
  use the PostgreSQL data layer; the MCP server does not issue its own SQL.
- **Production status:** the Render deployment verified in this report is the
  HTTP web app. The MCP server is a separate process and is not claimed to be
  hosted as a remote Render MCP endpoint.
- **How I checked:** I reviewed the tool handlers and confirmed automated
  tests cover tool registration, matching service results, staff permissions
  and missing/expired sessions. My reported Render checks concerned the web
  application.
