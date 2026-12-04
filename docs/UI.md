# UI checklist

The manual observations below are reported by me, the student. The agent did
not independently observe these browser checks. Screenshots are still to be
added under `docs/ui/`.

## Layout and typography

- [ ] **One spacing scale and one type scale.** Sizes come from a small set of design tokens, not from numbers typed where they were needed.
  - how I checked: I reviewed the live pages and the CSS. Spacing tokens are present, but I have not verified that typography sizes all use a tokenized type scale.
- [x] **Responsive at 380, 768 and 1280 pixels wide.** No horizontal scrollbar, no text running under another element.
  - how I checked: I checked the deployed UI at the three required viewport widths; I did not see horizontal scrolling or overlapping text. Screenshots to add.
- [ ] **Nothing jumps while the page loads.** Images and cards reserve their space before their content arrives.
  - how I checked: I reviewed the availability page's loading state. The list is populated after the request, and the repository does not show reserved skeleton cards. I have not supplied evidence that the layout remains stationary.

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
- [ ] **Text contrast is at least 4.5:1.** Name the tool you measured with.
  - how I checked: I reviewed text readability, but the contrast tool and measured ratios have not been recorded here. Add the tool name and evidence before marking this complete.
- [x] **Every input has a label** a screen reader reads, not just placeholder text.
  - how I checked: I checked the sign-in, availability and staff forms; their inputs have visible labels associated with them.
- [x] **The page has a correct `<title>` and `lang`.**
  - how I checked: I inspected the page titles and HTML language declarations on the sign-in, availability, bookings and staff pages.
- [ ] **Touch targets are at least 44 pixels.**
  - how I checked: I have not recorded measurements for every interactive target, including links. Measure and record them before marking this complete.

## The model feature

- [x] **It shows that it is thinking.** A model call is slow and a free service may have been asleep; a frozen button is the worst possible answer.
  - how I checked: I submitted a suggestion request on the deployed application and saw the in-progress message.
- [x] **It shows when it failed,** and the rest of the screen still works.
  - how I checked: I checked the suggestion failure/fallback behavior myself; the availability and booking flow remained usable.
- [x] **The user can tell the model's suggestion from a fact.** It is labelled as a suggestion, not presented as data the app knows.
  - how I checked: I checked the deployed result and saw it labelled as a suggestion.

## Decisions

- [ ] **Dark mode, or a written decision not to have one.**
  - what I decided and why: Record my decision here. The current UI uses a light theme.

## Evidence

Screenshots are intentionally pending, as I will add them after this draft. Add images of the availability screen's loading, content, empty and error states, and the model feature thinking and failing states here. Do not mark the UI evidence complete until the images are linked.
