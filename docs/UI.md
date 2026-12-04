# UI checklist

Manual observations below must be made by me, the student; code inspection and
calculated measurements are identified separately. Screenshots are still to be
added under `docs/ui/`. Do not describe a source-code check as a manual browser
observation.

## Layout and typography

- [x] **One spacing scale and one type scale.** Sizes come from a small set of design tokens, not from numbers typed where they were needed.
  - how I checked: I inspected `public/app.css`. Spacing uses `--space-1` through `--space-6`; text sizes use `--font-size-caption`, `--font-size-body`, `--font-size-card`, `--font-size-section` and `--font-size-page`. Colours, radii, focus colour, control size and loading-placeholder size are also tokens.
- [x] **Responsive at 380, 768 and 1280 pixels wide.** No horizontal scrollbar, no text running under another element.
  - how I checked: I checked the deployed UI at the three required viewport widths; I did not see horizontal scrolling or overlapping text. Screenshots to add.
- [ ] **Nothing jumps while the page loads.** Images and cards reserve their space before their content arrives.
  - how I checked: I added a 12rem skeleton placeholder for each list while its `aria-busy` state is true, and reserved the sign-in status line before submission. This reduces the initial shift; a list with multiple results can still grow beyond one placeholder. I have not yet measured the rendered pages during loading, so this remains open until I check it in the browser.

## The four states, on every screen

A screen that only handles "it worked" is a screen that lies to the user on the day it matters.

- [x] **Loading.** Something tells the user the app is working, within about 100 ms.
  - how I checked: I checked the availability and suggestion flows on the deployed application and saw their loading messages. Screenshots to add.
- [x] **Empty.** The screen says what this list is for and what to do next, instead of showing nothing.
  - how I checked: I checked the empty availability and bookings results on the deployed application; the page displayed an explanatory message.
- [x] **Error.** A sentence a person can read. Never a raw JSON body, never a stack trace, never just "Error".
  - how I checked: I checked the user-facing error state on the deployed application; it displayed a readable message. The automated server tests also verify generic errors do not expose stack traces.
- [x] **Success.** The user can see that what they did took effect, without reloading the page to find out.
  - how I checked: I created a reservation on the deployed application and saw the confirmation and the reservation in My bookings.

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

Screenshots are still pending. Save them under `docs/ui/` with these names. Use test/demo data, not real student e-mail addresses or credentials. Capture the whole application viewport, with the state message and relevant content visible.

The four screens are `/login`, `/availability`, `/my-bookings` and `/staff`. For sign-in, the empty form is the initial state, and successful sign-in redirects to My bookings; there is no separate success page.

| File | Screen and state to capture |
|---|---|
| `01-login-empty.png` | `/login`: untouched form with empty e-mail and password fields. |
| `02-login-loading.png` | `/login`: submit valid demo credentials while the browser is throttled; show “Signing in…”. |
| `03-login-error.png` | `/login`: submit an incorrect demo password; show the readable error. |
| `04-availability-loading.png` | `/availability`: submit a weekday date while the request is pending; show the loading message and reserved placeholder. |
| `05-availability-success.png` | `/availability`: available slots displayed, with a “Book this slot” action visible. |
| `06-availability-empty.png` | `/availability`: a valid date with no future free slots; show the explanatory empty message. |
| `07-availability-error.png` | `/availability`: failed availability request; show the readable error, not raw JSON. |
| `08-suggestion-loading.png` | `/availability`: submit a suggestion request; show “Finding a suggestion…”. |
| `09-suggestion-fallback.png` | `/availability`: show the fallback explanation and usable available slots after Gemini is unavailable. |
| `10-bookings-loading.png` | `/my-bookings`: initial loading message and placeholder. |
| `11-bookings-empty.png` | `/my-bookings`: signed-in demo student with no bookings; show the explanatory message. This also proves successful sign-in if reached from the login form. |
| `12-bookings-success.png` | `/my-bookings`: signed-in demo student with a booking and its details. |
| `13-bookings-error.png` | `/my-bookings`: failed bookings request; show the readable error. |
| `14-staff-loading.png` | `/staff`: dashboard loading, with both lists visibly pending. |
| `15-staff-empty.png` | `/staff`: empty workstation and booking lists with their explanatory messages. |
| `16-staff-success.png` | `/staff`: populated workstation and booking lists, using demo data. |
| `17-staff-error.png` | `/staff`: failed dashboard request; show the readable error. |

Also capture the availability screen at **380px, 768px and 1280px** wide to evidence responsive layout. Do not fake a provider outage or database failure on the public production service; use an approved local/test setup for failure screenshots. The sign-in success redirects to My bookings, so there is no separate login success page to capture.
