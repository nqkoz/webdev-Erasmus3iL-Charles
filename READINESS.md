# Lab Booking · Production readiness

This report distinguishes my manual observations from automated checks and from
anything the agent independently verified. Selected screenshots are linked in
`docs/UI.md`; the set is intentionally selective and is not a full state matrix
for every screen.

## 1. Live URL and how to verify it

- **Live URL:** https://webdev-erasmus3il-charles.onrender.com
- **Observation:** I deployed the application on Render, signed in, created
  reservations and confirmed that reservation data persisted after a redeploy.
  The application was working during my manual checks.
- **How I checked:** I used the live site myself to sign in, create a
  reservation, redeploy the service and confirm the reservation remained.
  Separately, the agent requested `GET /health` on 2026-12-04 and received
  HTTP 200 with `{"status":"ok","db":"ok"}`. The agent did not perform the
  student's sign-in, reservation-creation or persistence checks. It separately
  observed the staff dashboard render three workstations and three reservations;
  this did not test persistence or modify production data.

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
- **Deployment observation (student-provided):** the Render dashboard showed
  a successful rollback-triggered deployment to commit `339499d`, with a
  displayed deployment duration of 11 seconds. The screenshot is
  [`22-render-rollback-11s.png`](docs/ui/22-render-rollback-11s.png).
- **How I checked:** I performed the failure and rollback checks myself in the
  Codespace/Render and observed the responses and site behavior. The automated
  `test/server.test.js` tests also exercise `/health`, malformed JSON, unknown
  paths and generic errors. The agent independently verified the healthy
  `/health` response, but did not observe my manual failure or rollback checks.
  The 11-second duration is the Render dashboard's displayed deploy duration,
  not an independently timed end-to-end recovery measurement.

## 4. Four states of one screen

- **Screen checked:** Find a workstation (`/availability`).
- **Observation:** I checked the loading, available-results, no-available-slots
  and error states. The page communicates the result and remains usable.
- **How I checked:** I exercised these states myself on the deployed
  application. Selected screenshots are under `docs/ui/`; the staff empty and
  error states were created with browser-only API mocks, not production data.

## 5. Request waterfall

- **Observation (student-provided, 2026-12-07):** the Network-panel screenshot
  for My bookings shows four requests, with `Finish: 251 ms`,
  `DOMContentLoaded: 181 ms` and `Load: 182 ms`. The document took 57 ms,
  `/app.css` 70 ms, `/my-bookings.js` 69 ms and the API fetch 65 ms. The
  screenshot is [`21-my-bookings-waterfall.png`](docs/ui/21-my-bookings-waterfall.png).
- **Observation (agent, single run on 2026-12-07):** the availability flow
  produced four browser timing entries: the document, `/app.css`,
  `/availability.js` and `GET /api/availability`. Navigation timing was
  540 ms, the API fetch took 71 ms, the last response ended at 701 ms, and
  available slots appeared 812 ms after navigation began. This is one
  observation, not a performance guarantee or load test.
- **How I checked:** the agent used the integrated browser on the deployed
  site, opened `/availability`, requested the selected date and read the
  Navigation/Resource Timing entries. No booking was created. The student
  supplied the separate My bookings Network-panel screenshot; its address bar
  is not visible, so the exact host cannot be independently confirmed from
  that image.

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

1. **Student-authored defence evidence is incomplete (submission risk).**
   The main draft in `DEFENSE.md` is now written from my supplied answers, but
   its final answer identifies the Lab Booking MCP server as the part I
   understand least and still need to rehearse. The student reports manually
   checking the states that lack screenshots in the screen-rendering table in
   `SPEC.md`; those checks are not independently observed and the visual
   evidence set remains selective. The student also reports that CLS is now
   0.00 on `/my-bookings` after disabling Bitwarden. The earlier
   [Performance capture](docs/ui/23-my-bookings-cls-0.12.png) records the
   previous 0.12 result; the reported extension cause and new measurement were
   not independently verified. The UI checklist and observations are in
   `docs/UI.md`. The student supplied a waterfall screenshot and an 11-second
   Render deploy duration; both are recorded above, but neither result was
   independently measured by the agent. Exercise 5 is deferred for now.
   **How I checked:** I reviewed `SPEC.md`, `DEFENSE.md`, `docs/UI.md` and
   this report; the HTML comments are examples, not submitted answers.
2. **No production load or concurrency test is documented (availability and
   booking-conflict risk).** Automated tests cover overlapping bookings, but
   that is not a load test of the deployed Render/Neon setup.
   **How I checked:** I reviewed the test suite and the manual results recorded
   for this deployment; neither provides production load-test results.
3. **The exact cost of a Gemini suggestion is not measured (cost uncertainty).**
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
  The student reports manually checking the in-progress and failure/fallback
  states. The in-progress screenshot was not supplied; the fallback screenshot
  is linked above.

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

<!-- Defence example to adapt, not a claim to recite:
The suggestion is advisory: slotSuggestionService sends the selected activity,
date and current free-slot details through geminiClient, then validates the
answer against current availability. The provider has an eight-second timeout;
a deterministic fallback is used and no booking is created automatically.
State what data leaves the app, how tests fake the provider, and how you will
calculate cost from real token usage and the provider price list on a stated
date. Rewrite this in your own words; do not invent a measured cost.
-->
