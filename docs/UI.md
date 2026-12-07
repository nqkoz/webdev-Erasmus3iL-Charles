# UI checklist

Manual observations below must be made by me, the student; code inspection and
calculated measurements are identified separately. Screenshots are partially
recorded under `docs/ui/`; missing screenshots are explicitly identified as
student-reported manual checks, not captured evidence. Do not describe a
source-code check as a manual browser observation.

## Layout and typography

- [x] **One spacing scale and one type scale.** Sizes come from a small set of design tokens, not from numbers typed where they were needed.
  - how I checked: I inspected `public/app.css`. Spacing uses `--space-1` through `--space-6`; text sizes use `--font-size-caption`, `--font-size-body`, `--font-size-card`, `--font-size-section` and `--font-size-page`. Colours, radii, focus colour, control size and loading-placeholder size are also tokens.
- [x] **Responsive at 380, 768 and 1280 pixels wide.** No horizontal scrollbar, no text running under another element.
  - how I checked: I checked the deployed UI at the three required viewport widths; I did not see horizontal scrolling or overlapping text. Captures are linked under Evidence.
- [x] **Nothing jumps while the page loads.** Images and cards reserve their space before their content arrives.
  - how I checked: The student reports three DevTools Performance runs each on `/login`, `/availability` and `/staff` with CLS 0.00. `/my-bookings` initially showed CLS 0.12 and repeated results above 0.10 while the Bitwarden extension was enabled. After disabling Bitwarden, the student reports `/my-bookings` CLS 0.00. The student attributes the earlier shift to the extension; this cause was not independently verified by the agent. The [earlier Performance capture](./ui/23-my-bookings-cls-0.12.png) records the 0.12 result, not the current state. No CSS change was made.

## The four states, on every screen

A screen that only handles "it worked" is a screen that lies to the user on the day it matters.

- [x] **Loading.** Something tells the user the app is working, within about 100 ms.
  - how I checked: I checked the availability and suggestion flows on the deployed application and saw their loading messages. Selected captures: [availability](./ui/04-availability-loading.png) and [staff](./ui/14-staff-loading.png).
- [x] **Empty.** The screen says what this list is for and what to do next, instead of showing nothing.
  - how I checked: I checked the empty availability and bookings results on the deployed application; the page displayed an explanatory message. Selected captures: [availability](./ui/06-availability-empty.png) and [staff mock](./ui/15-staff-empty.png).
- [x] **Error.** A sentence a person can read. Never a raw JSON body, never a stack trace, never just "Error".
  - how I checked: I checked the user-facing error state on the deployed application; it displayed a readable message. The [staff error capture](./ui/17-staff-error.png) uses a browser-only HTTP 503 mock. Automated server tests also verify generic errors do not expose stack traces.
- [x] **Success.** The user can see that what they did took effect, without reloading the page to find out.
  - how I checked: I created a reservation on the deployed application and saw the confirmation and the reservation in My bookings. Selected rendering captures: [availability](./ui/05-availability-success.png), [my bookings](./ui/12-bookings-success.png) and [staff](./ui/16-staff-success.png).

## Keyboard and accessibility

- [x] **The main flow works with the keyboard alone.** Sign in, do the core action, sign out, without touching the mouse.
  - how I checked: I completed the sign-in, reservation and sign-out flow using keyboard navigation on the deployed site.
- [x] **The focused element is visible.** A `:focus-visible` outline that is not switched off.
  - how I checked: I navigated the page with the keyboard and saw the visible focus outline.
- [x] **Text contrast is at least 4.5:1.** Name the tool you measured with.
  - how I checked: A local Node.js contrast-check script using the WCAG relative-luminance formula measured the token pairs in `public/app.css`: body text/page 14.36:1; body text/surface 15.56:1; muted text/page 5.72:1; muted text/surface 6.20:1; primary text/page 7.65:1; primary text/surface 8.29:1; white/button 8.29:1; white/hover button 10.99:1; error text/error surface 7.15:1. Every listed text pair is above 4.5:1. The updated focus indicator is 8.34:1 against white.
- [x] **Every input has a label** a screen reader reads, not just placeholder text.
  - how I checked: I checked the sign-in, availability and staff forms; their inputs have visible labels associated with them.
- [x] **The page has a correct `<title>` and `lang`.**
  - how I checked: I inspected the page titles and HTML language declarations on the sign-in, availability, bookings and staff pages.
- [x] **Touch targets are at least 44 pixels.**
  - how I checked: `public/app.css` gives inputs, selects, buttons and the Google/action links a minimum height of 44 CSS pixels. The deployed sign-in page's inputs and buttons measured 44px high in the browser before these CSS changes; recheck all interactive controls after deploying this update.

## The model feature

- [x] **It shows that it is thinking.** A model call is slow and a free service may have been asleep; a frozen button is the worst possible answer.
  - how I checked: I submitted a suggestion request on the deployed application and saw the in-progress message.
- [x] **It shows when it failed,** and the rest of the screen still works.
  - how I checked: I checked the suggestion failure/fallback behavior myself; the availability and booking flow remained usable.
- [x] **The user can tell the model's suggestion from a fact.** It is labelled as a suggestion, not presented as data the app knows.
  - how I checked: I checked the deployed result and saw it labelled as a suggestion.

## Decisions

- [x] **Dark mode, or a written decision not to have one.**
  - what I decided and why: I am keeping a light-only theme. The project is a small lab-booking application, and a second theme would add implementation and testing work without improving its core booking flow. I will revisit this if users need a dark theme.

## Evidence

Screenshots are partially recorded under `docs/ui/`. Rows without a linked image were manually checked by the student on 2026-12-07, but no screenshot was supplied. Use test/demo data, not real student e-mail addresses or credentials. Capture the whole application viewport, with the state message and relevant content visible.

The four screens are `/login`, `/availability`, `/my-bookings` and `/staff`. For sign-in, the empty form is the initial state, and successful sign-in redirects to My bookings; there is no separate success page.

| File | Screen and state to capture |
|---|---|
| [`01-login-empty.png`](./ui/01-login-empty.png) | `/login`: untouched form with empty e-mail and password fields. |
| `02-login-loading.png` | `/login`: student reports manually checking valid sign-in and the “Signing in…” state; no screenshot supplied. |
| `03-login-error.png` | `/login`: student reports manually checking the invalid-credentials message; no screenshot supplied. |
| [`04-availability-loading.png`](./ui/04-availability-loading.png) | `/availability`: 2026-12-07 while the request is pending; shows the loading message and the top of the reserved placeholder. No booking was created. |
| [`05-availability-success.png`](./ui/05-availability-success.png) | `/availability`: 2026-12-07, 30 available slots, with a “Book this slot” action visible. No booking was created. |
| [`06-availability-empty.png`](./ui/06-availability-empty.png) | `/availability`: 2026-12-04, with the explanatory “No future slots are available for this date.” message visible. |
| `07-availability-error.png` | `/availability`: student reports manually checking the readable error after a failed availability request; no screenshot supplied. |
| `08-suggestion-loading.png` | `/availability`: student reports manually checking the “Finding a suggestion…” state; no screenshot supplied. |
| [`09-suggestion-fallback.png`](./ui/09-suggestion-fallback.png) | `/availability`: the app reports that Gemini could not provide a valid suggestion and shows the first matching slot as a fallback. Captured 2026-12-07; no booking was created. |
| [`10-bookings-loading.png`](./ui/10-bookings-loading.png) | `/my-bookings`: initial loading message and placeholder. |
| `11-bookings-empty.png` | `/my-bookings`: student reports manually checking the explanatory message for a signed-in student with no bookings; no screenshot supplied. |
| [`12-bookings-success.png`](./ui/12-bookings-success.png) | `/my-bookings`: signed-in session with bookings and their details. Captured 2026-12-04; the visible bookings are dated 2026-11-23, so this is rendering evidence only, not proof of a new or current booking. |
| `13-bookings-error.png` | `/my-bookings`: student reports manually checking the readable error after a failed bookings request; no screenshot supplied. |
| [`14-staff-loading.png`](./ui/14-staff-loading.png) | `/staff`: both lists show placeholders while browser-delayed GET requests are pending; the real responses load afterward. |
| [`15-staff-empty.png`](./ui/15-staff-empty.png) | `/staff`: explanatory empty messages. Browser-only API mocks returned empty arrays; this is not evidence that production data is empty. |
| [`16-staff-success.png`](./ui/16-staff-success.png) | `/staff`: live workstation and booking lists using demo data. The visible bookings are dated 2026-11-23 and 2026-11-24, so this is rendering evidence only. |
| [`17-staff-error.png`](./ui/17-staff-error.png) | `/staff`: readable error message. A browser-only API mock returned HTTP 503; no production outage was induced. |

Responsive captures: [380px (loading)](./ui/04-availability-loading.png), [768px](./ui/19-availability-768.png) and [1280px](./ui/20-availability-1280.png). Staff empty and error screenshots use browser-only API mocks; they test the rendered client states and do not claim a production outage or empty database. No production data was changed. The sign-in success redirects to My bookings, so there is no separate login success page to capture.

Layout-shift observation (student-reported, 2026-12-07): the student reports CLS 0.00 on `/login`, `/availability` and `/staff` in three runs each, and CLS 0.00 on `/my-bookings` after disabling the Bitwarden extension. Earlier runs with Bitwarden enabled showed CLS 0.12 and then above 0.10; the student attributes the shift to the extension. The [provided Performance capture](./ui/23-my-bookings-cls-0.12.png) is historical evidence of the earlier result, not the current state. The extension's role and the new 0.00 reading have not been independently observed by the agent.
