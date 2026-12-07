# Agent log

One entry per agent session, newest at the bottom. Be honest: what went wrong is the useful part.

## 2026-10-06 · MCP server implementation
- Goal: Build and test the MCP server for Exercise 1.
- Delegated: Asked the agent to explain the MCP protocol, help implement tools/list and tools/call, and debug the server.
- Checkpoints: Tested initialize, tools/list, find_lecture, tool errors, protocol errors, and reached 12/12 checks.
- Went wrong: student.json was initially missing, causing an ENOENT error. The package.json test script created by npm init also returned exit code 1.
- Changed by hand: Created student.json, tested the server from the terminal, and updated project configuration.
## 2026-10-20 · Recover repository and review Exercise 1

- Goal: recover the published work locally and repair its documentation.
- Delegated: ChatGPT/Codex inspected files, compared the official template, ran checks, and wrote documentation. No protocol handler was changed.
- Checkpoints: direct MCP check, npm.cmd test, and Windows npm launch check all passed 12/12; Exercise 2 check passed 14/30.
- Went wrong: no matching copy was found in the searched local folders; the MCP README sections were empty. The previous review incorrectly treated the 10-lecture dataset as necessarily outdated; the current template contains the same dataset.
- Changed by hand: none during this agent session; the student must review the changes.
- Remaining: manual terminal session, real-agent tool-choice experiment, and instructor decision on unavailable ChatGPT token statistics.

## 2026-10-20 · Check Exercise 1 against the course page

- Goal: compare the current Exercise 1 implementation with the official checklist.
- Delegated: none.
- Checkpoints: `npm.cmd test` passed 12/12; the configured npm launch passed 12/12; a direct call to `get_student_info` returned a successful text result.
- Went wrong: the first PowerShell pipeline reported a non-zero status despite printing the expected tool reply; rerunning through `cmd.exe` returned exit code 0.
- Changed by hand: no MCP server or course-provided check code was changed. The official instructions reserve protocol-handler implementation to the student.
- Remaining: the student must capture the required hand-entered terminal transcript and perform the real-agent tool-description experiment. These were not simulated or claimed.

## 2026-10-20 · Clarify Copilot access to local data

- Goal: make it clear how Copilot connects to the Exercise 1 data tools.
- Delegated: none.
- Checkpoints: called `find_lecture` and `get_student_info` through the available MCP tools; both returned data. Removed the unused `MCP_TOKEN` environment placeholder from the VS Code MCP configuration.
- Went wrong: the VS Code setup did not explain how to confirm the tools in Copilot Agent mode, and the unused token placeholder could suggest a key was required.
- Changed by hand: documented the VS Code Copilot connection and manual verification steps in `mcp-server/README.md`; simplified `.vscode/mcp.json`.
- Remaining: the student still needs to confirm tool visibility and selection in the local VS Code Copilot UI; this session did not verify that UI.

## 2026-10-20 · Verify Exercise 1 evidence and MCP availability

- Goal: rerun the Exercise 1 checks, capture actual server exchanges, verify both tools, and determine whether the description experiment can be performed in independent agent sessions.
- Delegated: started one independent Copilot session with the question "What does lecture 5 cover?" and no file edits.
- Checkpoints: direct self-check passed 12/12; Windows npm launch check passed 12/12; replayed every message from `messages.jsonl` against the actual server and captured the replies; called `find_lecture(5)` and `get_student_info` through MCP in this session; both calls returned the local data.
- Went wrong: the independent session did not use MCP and instead searched and read `mcp-server/lectures.json`. It is not valid evidence of an agent selecting the tool. The independent session's tool trace had no MCP invocation.
- Changed by hand: no code or data changed. This log records only actions and results actually observed.
- UI evidence reported by the student: in a fresh VS Code Copilot Agent conversation, the exact question "What does lecture 5 cover?" showed a visible `find_lecture` call. This is a user-reported UI observation, separate from the direct MCP tool invocations above.
- Preliminary UI attempt: before the controlled comparison, the student reported no visible tool call in one chat and was unsure whether `my-project` had reloaded. This attempt is excluded from the comparison because the reload was not confirmed.
- Controlled description comparison, user-reported UI observations: with the original description, a fresh Copilot Agent chat showed a visible `find_lecture` call and returned "What the agent built, part 1 covers HTTP, REST vs. GraphQL, data modeling, ORMs, and application layers." The student changed only the description to `Return course lecture information`, confirmed restarting `my-project` and seeing both tools, then asked the same question in a fresh chat; `find_lecture` was again visible and the answer was "Lecture 5 covers HTTP, REST vs. GraphQL, data modeling, ORMs, and application layers."
- Conclusion from the controlled observations: tool choice did not change between the two trials; both selected `find_lecture`, while the answer wording differed. This is based on the student's reports of the VS Code UI, not an independently captured UI trace.
- Cleanup and checks: restored the original description in the local `server.js`; the local server advertises the original description. The direct and Windows npm self-checks passed 12/12 after restoration.
- Remaining: the course's hand-entered terminal transcript is still outstanding. The automated replay was captured separately and is not presented as the student's manual transcript. Do not claim the lab is complete while this evidence requirement is outstanding.

## 2026-11-01 · Exercise 2 Lab Booking vertical slices

- Goal: complete Exercise 2 for the selected Lab Booking project, building and verifying the specification, database, sign-in, bookings list, availability, booking and cancellation flows.
- Delegated: none.
- User decisions: Node.js 22, Express, SQLite and plain HTML/CSS/JavaScript; Google OAuth with verified-email account linking; Gemini 2.5 Flash slot suggestions with non-personal structured input; one-hour weekday slots, 08:00–18:00 Europe/Sofia, a 30-day booking horizon and a three-future-booking student limit. User approved adding and installing `express` and `better-sqlite3`, and approved the sign-in/my-bookings slice plan.
- Checkpoints: `node checks/ex2.mjs` passed 32/32; installed only the two approved dependencies; student inspected the initial database (two labs and three workstations) and confirmed local sign-in. The student confirmed the bookings page details, deletion/reload behavior for demo booking ID 2 (PC-02, Lab 1250), and the availability form and slots. Unauthenticated requests to the running server returned 401 for `/api/my-bookings` and 302 to `/login` for `/my-bookings`. The student declined a persistent UI booking test. The complete automated suite passes 16 app tests plus the Exercise 1 MCP check 12/12; `npm run coverage` reports 100% lines, branches and functions for included `src/**`; the Exercise 2 self-check passes 32/32.
- Went wrong: the first database test run exposed Windows SQLite file handles being deleted before the database closed; cleanup order was corrected and the tests then passed.
- Changed by hand: replaced the Exercise 2 template with the Lab Booking specification; updated project commands/conventions; added migrations `001_initial_schema.sql` and `002_seed_state.sql`, SQLite setup and reference data, local scrypt password hashing and persistent sessions, login/bookings/availability routes and pages, service/repository operations for per-user bookings, availability, booking and cancellation, and tests for AC-1 through AC-7 and AC-14 through AC-17. Added blank seed-account settings to `.env.example` after approval; did not create or inspect `.env`.
- Went wrong: the integrated browser could not connect to the temporary local test server, so it did not provide visual evidence for the new bookings page.
- Remaining: browser UI observations are user-reported, not independently captured. The booking-creation confirmation was not manually tested because the student chose not to create a persistent booking; automated tests prove its API behavior. The availability/booking/cancellation work was kept as bonus scope at the student's request. No Google OAuth, AI model, staff management/dashboard or project MCP tool has been implemented; these are wider-project requirements, not Exercise 2's first slice.

## 2026-11-03 · Exercise 3 — slot suggestion and full self-check

- Goal: build the workstation suggestion feature end-to-end and satisfy Exercise 3's self-check against the current SPEC.
- Autonomy: the agent works on one approved plan step at a time; it stops after each step for tests and the student's diff review. The student makes each commit after reviewing it.
- Checkpoints: user approved the final plan before code; proceed one step at a time with tests and diff review; fake Google/Gemini clients in tests; no `.env` inspection/edit; student reviews UI and HTTP results; ask before committing or pushing.
- User decisions: preferences are web/cloud or networking; no match returns a clear result without booking; Gemini failures or invalid output use the first matching available slot, or report no match; only non-identifying preference, date and current availability may be sent to Gemini; add an `activity_type` migration to workstations. User expanded scope to cover all current acceptance criteria and Exercise 3 self-check requirements, including staff, Google OAuth and the five specified MCP tools.
- Reviewed plan (approved 2026-11-03): (1) migration 003 for constrained workstation activity types, existing-row backfill and Google identities; (2) staff create/list services, protected routes/dashboard and AC-8/9 tests; (3) Google authorization-code flow, verified-email account linking and fake-client AC-13 tests; (4) Gemini suggestion service, authenticated API and UI with timeout, validated output, deterministic fallback and AC-18..23 tests; (5) separate Lab Booking MCP server with the five specified tools, session authentication, shared services and AC-12 tests; (6) complete AC-1..23 test traceability, architecture note, rule-removal proof and all final checks.
- Changes made in plan review: expanded the initial suggestion-plus-three-tools scope to include staff and Google OAuth after the student requested the full Exercise 3 self-check; preserve the Exercise 1 server and do not weaken the course checker.
- Step 2 checkpoint: implemented staff-only lab/workstation creation, staff workstation and all-bookings listings, protected `/staff` and `/api/staff/*` routes, role-aware login redirect, and the staff dashboard. The student committed this step as `9536a20 Staff: add dashboard and booking management`.
- Step 3 checkpoint: implemented Google authorization-code sign-in with state and PKCE, a provider client with eight-second network timeouts, verified-email-only linking, passwordless student account creation and the existing application session. `npm.cmd test` passed 30 app tests and Exercise 1 MCP 12/12; `npm.cmd run coverage` passed 30 tests at 100% lines, branches and functions; `node checks/ex2.mjs` passed 32/32. OAuth tests use fake clients/stubbed fetch and make no Google requests. No `.env` or persistent database was inspected or modified.
- The student reviewed and committed step 3 as `c3e84c7 Google: add verified OAuth sign-in`.
- At the time of the OAuth implementation commit, real provider credentials and browser sign-in had not yet been verified; see the following dated entry for the student's subsequent report.
- Step 4 checkpoint: added the authenticated slot-suggestion API and UI, Gemini client with an 8-second timeout, non-personal availability-only request payload, slot-id/reason validation and deterministic first-match fallback. `npm.cmd test` passed 42 application tests and Exercise 1 MCP 12/12; `npm.cmd run coverage` passed all 42 tests at 100% lines, branches and functions; `node checks/ex2.mjs` passed 32/32. All model tests used stubs; no real provider request was made. The changed-file check confirmed `.env` was not modified.
- At the time of this entry, step 4 was current. The student later reviewed and committed that step; see the dated follow-up entries for subsequent work.

## 2026-11-03 · Verify Google OAuth setup

- Goal: guide the student through configuring the Google OAuth test client and verify the end-to-end sign-in.
- Delegated: none.
- Checkpoints: the student reported creating a Google web OAuth client, registering `http://localhost:3000/auth/google/callback`, adding their test account and configuring the local `.env`. The student reported that the login page showed the Google button and that sign-in with the test account succeeded.
- Went wrong: no shared browser page was available, so the agent did not independently observe the provider redirect or authenticated session. Treat the successful login as student-reported evidence.
- Changed by hand: updated the project status and spec evidence to distinguish the student's report from independently observed test results. No credentials were requested in chat; `.env` was not read or modified by the agent.
- Remaining: the student reported stopping the temporary test server. The Gemini feature is now implemented and awaits review/commit; the Lab Booking MCP server remains outstanding.

## 2026-11-10 · Exercise 3 Lab Booking MCP server

- Goal: implement the Exercise 3 project MCP server without changing the student-authored Exercise 1 server or its tools.
- User decisions: approved a separate Lab Booking server with `list_free_slots`, `my_bookings`, `book_slot`, `cancel_booking` and `suggest_slot`; approved staff read-only access to free-slot listings while keeping booking, cancellation and suggestions student-only.
- Implemented: the new JSON-RPC server authenticates every call against the user's active `lab_session`, then calls the same booking and suggestion services used by HTTP. Added VS Code/Gemini MCP configuration, the `mcp:lab-booking` command, and documentation for the session token and separate servers. The existing Exercise 1 configuration and MCP command remain in place.
- Authorization: `bookingService.listAvailableSlots` now allows students and staff, as required by `SPEC.md`; student-only service guards still apply to bookings, cancellations and suggestions.
- Evidence: AC-12 tests cover tool registration/protocol behavior, parity with HTTP, staff read-only permissions, expired sessions and refusing startup without a token. The Exercise 1 server tests remain unchanged.
- Verification: targeted MCP and booking tests passed 12/12; `npm.cmd test` passed 47/47 app tests and Exercise 1 MCP 12/12; `npm.cmd run coverage` passed all 47 tests at 100% lines, branches and functions; `node checks/ex2.mjs` passed 32/32; `node checks/ex3.mjs` passed 18/18 when run with a temporary local Windows shim resolving `npm` to `npm.cmd` (the shim was removed afterward).
- Safety: `.env` was not read or modified; no credentials were sent to a provider. No commit was created.
- Remaining: the student should review and commit this step before any further work.

## 2026-11-17 · Exercise 3 manual evidence and architecture note

- Goal: review remaining Exercise 3 evidence before starting Exercise 4.
- User-reported manual checks: the student confirmed checking the HTTP conflict response (409), unauthenticated response (401), and another user's cancellation response (403). The student also confirmed the availability screen's loading, empty and server-error states. These are student-reported results; the agent did not observe the checks.
- Architecture note: the student drafted the explanation in their own words, asked for it to be added to `SPEC.md`, and confirmed the resulting note. The agent added full relative file paths, date/overlap details, the MCP path and a front-end layering trade-off.
- Verification: the student reported that `node --test --test-name-pattern="AC-20 the suggestion service replaces" test/slotSuggestion.test.js` failed as expected while the invalid-model-slot fallback rule was commented out. The agent restored the rule, then `node --test test/slotSuggestion.test.js` passed 10/10 and `npm.cmd test` passed 48/48 application tests plus the Exercise 1 MCP check 12/12. `git diff --check` passed.
- Remaining: the student should finish reviewing the feature diff and the Exercise 3 “What the agent did that I did not ask for” section, then commit and push the pending changes and check CI.

## 2026-11-21 · Exercise 4 PostgreSQL and deployment preparation

- Goal: move Lab Booking from SQLite to PostgreSQL, prepare a Docker deployment, add operational endpoints and enforce the Exercise 4 coverage gates.
- Delegated: none. The migration plan and dependency changes had been approved earlier in the conversation.
- Checkpoints: `npm.cmd test` passed 55 application tests and the Exercise 1 MCP conformance check passed 12/12. `npm.cmd run coverage` passed 100% service lines/functions/branches and 91.97% overall lines. `node checks/ex2.mjs` passed 32/32 before the final startup-readiness tests were added.
- Went wrong: the first Windows coverage command used single-quoted globs, which matched no files; the command was corrected and the report then showed the actual coverage. A transaction call retained SQLite's function-invocation style during the async conversion; the booking and MCP tests exposed it and it was fixed. The first server startup flow exited before `/health` could answer when PostgreSQL was unavailable; it now starts in a degraded state, reports 503 until initialization succeeds, and retries initialization. The first Codespace container run exposed that this retry path omitted the default PostgreSQL migrations directory; the default and a regression test are now added. `npm ci` also cannot remove an old native module file locked under ignored `node_modules`; `npm install` restored dependencies. Running the test and coverage commands simultaneously caused one MCP child-process timeout; rerunning each serially passed. No deployment-success claim was made, so none proved false.
- Changed by hand: added PostgreSQL migrations and async repositories/services, PGlite-backed tests, `/health`, 404/error handling, retryable database initialization, a Node 22 `Dockerfile`, `.dockerignore`, environment documentation and the two-level coverage command. Kept the historical SQLite migrations unchanged. Updated the architecture/spec and server documentation; did not open or modify `.env`.
- Remaining at the end of that session: the student still needed to use Codespaces and configure Neon/Render. The student later reported completing the deployment and manual checks; see the 2026-12-04 entry. This Windows terminal still could not run Docker or observe the student's browser checks.

## 2026-12-04 · Exercise 4 readiness evidence

- Goal: update the Exercise 4 readiness report and UI checklist from the student's manual observations.
- Student-reported checks: the student says the Render app, sign-in, reservations, data persistence after redeployment, failure/rollback checks, UI checks and latest CI run are all working. Screenshots are still to be added by the student.
- Independent check: requested `GET https://webdev-erasmus3il-charles.onrender.com/health`; received HTTP 200 with `{"status":"ok","db":"ok"}`. This does not independently verify the browser, reservation persistence, rollback, CI or screenshots.
- Changes: filled the nine `READINESS.md` sections with the student's report and clearly distinguished it from agent observations; updated `docs/UI.md` and `course.json`; updated this log, `USAGE.md`, `AGENTS.md` and the Exercise 4 status in `SPEC.md`.
- Remaining: screenshots and exact waterfall/rollback figures are not attached/recorded. Some checklist measurements and the dark-mode decision remain open. The screen-rendering table in `SPEC.md` must be written by the student as required by the course. Gemini token usage was not recorded, so the report does not invent a per-request cost.

## 2026-12-04 · Exercise 5 requirements and peer assignment

- Goal: begin Exercise 5 while following its rules of engagement.
- Student context: the student reports being alone and having no assigned peer or peer review of this project.
- Checkpoint: read the official Exercise 5 instructions and ran `node checks/ex5.mjs`; it returned 3/6. `REVIEW.md` is absent, and no test-first review-fix commits exist yet. The structural check says `DEFENSE.md` is present, but its template still needs the student's own answers.
- Went wrong: no permitted peer repository, frozen commit hash, actual review findings or manual observations were available, so no peer review or verdict was fabricated.
- Changed by hand: recorded this blocker and the check result only. No `REVIEW.md`, defense answers, review findings, test or application fix was invented.
- Remaining: ask the lecturer to assign a partner or approve an alternative procedure. After receiving authorization and the relevant review materials, conduct the required independent review passes, student-led manual triage and test-first fixes.

## 2026-12-04 · Course project and defence readiness

- Goal: compare the repository with the official course-project and defence guides.
- Checks: `npm.cmd test` passed 55 tests and Exercise 1 MCP conformance passed 12/12. `npm.cmd run coverage` passed the 80% overall and 100% service-layer gates; overall line coverage was 91.97%. The live deployment self-check received HTTP 200 from `/health` and served a titled page.
- Findings: `checks/project.mjs` reported 1/7 because its spawned `npm` command is not resolvable as `npm.cmd` on this Windows host, Exercise 4 treats an ignored, untracked local `.env` as committed, Exercise 5 remains incomplete, and `DEFENSE.md` is still an unfilled template. Exercise 4 also reports five unticked UI items and no screenshots. `git ls-files` confirmed `.env` is not tracked; `.gitignore` ignores it.
- Changed by hand: recorded this status only. No application code or student-authored defence answers were changed.
- Remaining: finish and evidence the UI checklist, complete the screen table and defence preparation, resolve Exercise 5 with the instructor/assigned peer, and confirm course-topic registration and examiner admission in My course.

## 2026-12-04 · UI tokens, contrast and screenshot plan

- Goal: address the Exercise 4 UI checklist items for type scale, layout stability, contrast, touch targets and dark-mode decision, and clarify the screen-state captures.
- Changed: added typography, colour, spacing and size tokens; set a 44px minimum for controls and links; improved focus-ring contrast; added busy-list placeholders and a sign-in loading message; documented contrast ratios, a light-only theme decision and a route-by-route screenshot list in `docs/UI.md`.
- Checks: `npm.cmd test` passed 55 tests and Exercise 1 MCP conformance passed 12/12. JavaScript syntax checks and `git diff --check` passed. Contrast values were calculated locally using the WCAG relative-luminance formula.
- Not observed: the updated pages have not been deployed or visually checked in a browser. Layout stability remains unticked, and no screenshots were captured or invented.
- Remaining: deploy the changes, manually inspect loading behaviour and all controls, capture the named states using demo data, add the image links, and verify responsive layouts at the stated widths.

## 2026-12-07 · Defence readiness and repository checks

- Goal: prepare defence evidence without resuming Exercise 5; review and add the student's supplied answers, including their honest response about the MCP code.
- Changed: added the student's architecture explanation to `SPEC.md` and their defence draft to `DEFENSE.md`; recorded that the Lab Booking MCP server is the part they understand least and need to rehearse; kept a comment reminder for the screen-rendering table; updated the readiness report with a single read-only browser timing observation; linked selected existing screenshots in `docs/UI.md`; added subtle card/button styling with reduced-motion support; fixed the `.env` check to inspect Git tracking and made npm-based self-checks work on Windows.
- Repository safety: the local `.env` is ignored and not tracked in the current Git tree or visible refs. Its contents were not opened or read; credentials were not changed.
- Checks: `node checks/ex3.mjs` passed 18/18; `npm.cmd run coverage` passed 55/55 tests, with 100% service coverage and 91.98% overall lines; `git diff --check` passed. `node checks/ex4.mjs` passed 33/34; its only open item is the student-owned layout-shift measurement. The live health check returned HTTP 200.
- Browser observation: one read-only `/availability` run recorded four timing entries and showed available slots 812 ms after navigation; one `GET /api/availability` took 71 ms. No booking was created. This is not a load test or a DevTools waterfall screenshot.
- Remaining at the time of this entry: the student still needed to write the screen-rendering table, rehearse the MCP request path, decide the layout-shift item from their own observation, and add any evidence they chose to submit. The rollback duration and Gemini per-request cost had not yet been recorded. Exercise 5 was not run or modified.
- Follow-up: added the student-owned layout-shift measurement steps to `docs/UI.md`; removed obsolete template comments and redundant code headings while retaining course instructions and test explanations. `npm.cmd test` passed 55/55 plus MCP 12/12; Exercise 2 passed 32/32 and Exercise 3 passed 18/18. Exercise 4 remains 33/34 because the student has not yet made the visual-stability observation.
- Later follow-up: inserted the student's screen-rendering table into `SPEC.md`, marking missing screenshots as pending. Added the student-provided My bookings Network capture and Render dashboard screenshot to `docs/ui/`, recording the displayed timings and 11-second deploy duration as student-provided evidence. The visual-stability observation remains pending.
- Later follow-up: the student provided a screenshot of the manually entered Exercise 1 MCP exchange. Saved it unchanged as `mcp-server/terminal-transcript-2026-12-07.png` and linked it in `mcp-server/README.md`, distinguishing it from the automated replay.
- Later follow-up: documented the student's visual-stability measurements in `docs/UI.md` and `READINESS.md`. Login, availability and staff each had three reported CLS 0.00 runs; My bookings repeatedly exceeded 0.10 (initially 0.12), including in a private window. DevTools did not identify a culprit. No fix was made at the student's request; leave the checklist item open.
- Later follow-up: added the student's provided `/my-bookings` Performance screenshot unchanged as `docs/ui/23-my-bookings-cls-0.12.png` and linked it from the UI and readiness notes. It confirms the route and CLS 0.12; the documented culprit analysis remains student-reported.
- Later follow-up: the student reports that disabling Bitwarden resolved the visual shift and `/my-bookings` now measures CLS 0.00. Updated the checklist and readiness notes with this student-reported result, retaining the earlier 0.12 screenshot as historical evidence. The student also reports manually validating all screen states that lack screenshots; these are labeled as manual checks, not captured or agent-observed evidence. The student reports rotating `.env` secrets; the file was not opened, and Git tracking was checked without reading its values. Validation: 55/55 tests passed, with 100% service coverage and 91.98% overall lines; Exercise 2 32/32, Exercise 3 18/18 and Exercise 4 34/34; `git diff --check` passed.