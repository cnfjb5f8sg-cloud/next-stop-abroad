# New segments report

Built on 21 December 2026 as a private review build. Nothing was deployed to production, no live records were changed and no real enquiry was sent.

## What was added

| Segment | Page | Main files |
|---|---|---|
| Intake Planner, stage 2 | `planner.html#dir`, `#sch` | `planner-dir.js`, additions to `planner.html`, `planner.css`, `planner.js` |
| PR & Settlement Explorer | `pr.html` | `pr.html`, `pr.css`, `pr.js`, `pr-data.js` |
| Course & University Finder | `courses.html` | `courses.html`, `courses.css`, `courses.js`, `courses-data.js` |
| Study Abroad Readiness Hub | `readiness.html` | `readiness.html`, `readiness.css`, `readiness.js`, `readiness-rules.js`, `tests/readiness-rules.test.js` |

The top navigation on every page now reads: Destinations · Course Finder · Intake Planner · PR & Settlement · Readiness Hub · About. The homepage sections that left the top nav (guides, careers, tools, journey) are still on the homepage. `scenes.js` holds the small landmark drawings shared by the subpages.

No environment variables, keys or server code are needed.

## How facts were checked

Every fee, date, points value and rule was read on the official government or institution page on 21 December 2026, and every record links to that page. Where a page did not publish a value for international students, or the value was ambiguous, the site shows "confirm on the official page" instead of a number.

Records held back or left incomplete on purpose:

- **Course Finder.** WSU Master of Data Science and UNSW Master of IT: the pages show domestic fees only, so the international fee is not shown. Canterbury Master of Applied Data Science: only 2026 fees, international fee unclear, kept in the review queue and hidden. UEL: the site blocks automated reading, kept in the review queue. Massey Master of IT: the page returned 404, not listed.
- **Intake Planner.** Chevening and Commonwealth scholarship values: "see official page". UEL September 2027 dates: published as "coming soon". Australia Awards: the page could not be read, so it is not listed.
- **PR Explorer.** Australian visa fees: Home Affairs publishes them through its pricing estimator, so the site links there. Australian processing: only commencement targets were available. Some Immigration New Zealand pages (Skilled Migrant points for 2026, Straight to Residence, Work to Residence, Accredited Employer Work Visa) block automated reading; those fields are marked as unverified.

## Course & University Finder

- Filters: search, country, level, subject, intake month, IELTS score, budget (turns on only once a country is chosen, because fees in different currencies are never compared), sort. Active filter chips and clear-all. Filters are written to the address bar so a search can be shared; the IELTS score is not.
- Cards with View details, Compare, Save course and Book consultation. Details dialog with a "confirm before you apply" list.
- Compare up to 4, with print / save as PDF.
- Match check with four results (Strong Academic Match, Potential Match, Additional Requirements Needed, Insufficient Information), each with reasons. It uses only verified fields: level, English and tuition. CGPA and visa rules are not checked, and the page says so. Answers are not saved.
- University directory built from the Intake Planner institutions.
- Cost calculator with two separate sums: funds to show for the visa (official living-cost figures from the four governments) and estimated spending for the whole course. A deposit is never counted twice. The BDT rate is entered by the student with a date; saving it is opt-in.
- Shortlist and comparison stay in the browser (`nsa-crs-saved`, `nsa-crs-cmp`).
- Consultation builds a WhatsApp message only after consent, and says that nothing has been sent until the student presses Send.
- Reads `?subject=` from the PR Explorer career cards.

## Study Abroad Readiness Hub

- Rules are in `readiness-rules.js`, separate from the page, with stable IDs for all 31 documents (5 personal, 13 academic, 13 financial; A11–A13, F12, F13 are the additions).
- Six steps (A–F) with Back, Continue and Skip / Not sure. Every answer can be changed later, and the list recalculates immediately.
- Labels: Usually needed, Depends on you, Later stage, Needs confirmation.
- Statuses: Available, In Progress, Not Available, Not Applicable, with undo. Marking a "usually needed" item Not Applicable moves it to the "to confirm" list instead of clearing it.
- Percentage = 100 × available ÷ applicable tasks due now, rounded. Later, to-confirm, duplicate and confirmed not-applicable tasks are left out. With nothing applicable the page says "Let's confirm what applies". If nothing has been marked yet, no percentage is shown.
- Each sponsor gets separate tasks. The birth certificate (P03) can count as relationship proof (F12), and the employment letter (A11) can cover the gap documents (A10), but only after the student ticks that the instructions confirm it. The pair is then counted once.
- Official links appear only after a destination is chosen. Each link shows the date it was checked and a review date (21 March 2027). The catalogue items themselves are labelled general guidance.
- Privacy: no uploads, no ID or account numbers, nothing in the address bar, no requests sent. Saving on the device is opt-in, warns about shared computers, expires after 30 days and can be deleted.
- Booking opens only on a deliberate click and shows exactly what will be shared (name, contact, destination, intake, preferred time and time zone). The site has no booking backend, so after validation it says that nothing was sent and offers a WhatsApp message instead. It never shows a false success.

### Editing the catalogue

Open `readiness-rules.js`. Each entry in `CATALOGUE` has `id` (do not change), `cat`, a default `label`, the bilingual texts `name`, `what`, `act` and `cover`, and an optional `note`. When to show an item is decided in `buildTasks()`. Official links are in `SOURCES` with `checked` and `review` dates. After an edit, run `node tests/readiness-rules.test.js`.

## Tests run

Local server, headless Chromium with Playwright. All passed with no page errors and no horizontal overflow.

- **Readiness rules:** 13 unit tests covering the catalogue counts, all eight brief journeys at rule level, the 6 of 10 = 60% example, the zero denominator, 100% with unresolved items, Not Applicable flagging, ongoing degrees, exemptions, scholarship and loan funding, and links.
- **Readiness page, at 1440, 390, 360 (dark) and 820 px:**
  - journey 1 (no sponsor or degree tasks);
  - status, undo and expand;
  - journey 2 (salary shown, trade licence hidden, the linked relationship proof drops the count from 16 to 15);
  - journey 6 (two sponsors kept separate);
  - language switch keeps answers;
  - print view;
  - booking validation and the honest "not sent" state, with no checklist data in the WhatsApp text;
  - device saving, and reset with confirmation;
  - journey 5 (skip everything: no percentage);
  - zero network requests during the whole session.
- **Course Finder, desktop, mobile and dark:**
  - filters, `?subject=it`, the empty state, the budget filter and the URL;
  - the details dialog and focus return;
  - the 4-course compare limit;
  - the cost calculator (UOW: first-year tuition AUD 45,456 − 5,000 deposit = 40,456);
  - match results, shortlist, booking, the directory and the review queue.
- **Regressions:** the homepage, guides and FAQ, the Intake Planner stage 1 and 2 tests, and the PR Explorer (AU 75, CRS 509 / 1109 with PNP, NZ 5 → 6).

Not tested: a real screen reader, and real printing to paper. Print was checked with print-media emulation.

## Still to do before going live

- Recheck every dated fact. Plan a review every term, starting by 21 March 2027.
- Add more courses only after reading the official page. Leave unclear records in the review queue.
- Connect a real booking backend: the forms are ready to pass only the fields listed above.
- If a database is added later, use one table per record type (`courses`, `institutions`, `visas`, `readiness_rules`) with `source_url`, `scope`, `checked_on`, `review_by` and `status` (`published` / `pending`). Do not store questionnaire answers on a server by default.
