# Student Journey Planner: implementation notes

A private review build made on 21 December 2026. Nothing was deployed to production.

## What it is

`journey.html` is the spine that connects the other tools. A student answers nine short setup questions. The planner then builds a personal roadmap of ten phases, from first research to the first month after arrival.

| Phase | Connects to |
|---|---|
| 1 Discover your future | PR & Settlement Explorer, country comparison |
| 2 Course and institution | Course Finder, scholarship calendar |
| 3 English preparation | Course Finder IELTS requirements; verified visa English facts |
| 4 Documents | Readiness Hub (its 31-item checklist is **not** copied) |
| 5 Money | Cost calculator; verified funds facts |
| 6 Application | Intake Planner directory and deadlines |
| 7 Enrolment and visa preparation | Country tasks: AU CoE, OSHC and Genuine Student; NZ Offer of Place, tuition, AIP and insurance; UK pre-CAS, CAS, TB and IHS; CA LOA, PAL/TAL and CAQ |
| 8 Visa | Biometrics or medicals, official updates, decision, conditions |
| 9 Before you fly | Pre-departure tasks |
| 10 Arrival | First-week and first-month tasks |

## What it reuses instead of duplicating

- **Timing:** the visa lead time per country comes from the Intake Planner (`NSP.plan`). Every window is written relative to it.
- **Task explanations:** 28 tasks use the Intake Planner's own text (`NSP.K`) through their `k` key.
- **Verified country facts:** English, funds, visa and work facts come from the Student guide (`NSA.info`), with its dates and links.
- **Verified institution dates:** if the student picks a listed institution, its verified start date and deadline come from `planner-dir.js` and are labelled **Official**.
- **Course shortlist:** read from the Course Finder (`nsa-crs-saved`).
- **Readiness summary:** worked out with `readiness-rules.js` from the Readiness Hub's own saved data, only if the student saved it there.
- **Booking:** with consent, the planner fills the existing homepage booking form through `sessionStorage`, which is read once and then removed. That form still only prepares a WhatsApp message and says nothing has been sent.

## Dates

| Label | Meaning |
|---|---|
| Suggested | A planning window from `journey-data.js`, measured back from the intake start |
| Your date | A date the student set |
| Official | A verified institution deadline or start date |

- No government deadline or processing time is invented.
- With no intake chosen, no dates are shown.
- Changing the intake or the country recalculates everything.
- Tasks in phases the student says they have already passed are never marked overdue. Instead the student is offered a quick "mark as done".

## Progress

- Percentage = completed ÷ applicable tasks.
- "Not applicable" removes a task from the count. "Needs confirmation" keeps it in the count.
- "Where applicable" tasks start as **Needs confirmation**, never as required. Examples: UK TB test, Canada PAL and CAQ, NZ AIP, and tax numbers in Australia and New Zealand.
- Statuses taken from the setup answers are labelled as the student's own answers.
- Offer and visa-decision tasks say they are the student's own record, not a confirmed outcome.

## Privacy

- No uploads, no identity or bank fields, and no analytics.
- Nothing is sent anywhere. In tests, no request carried a single answer.
- Saving is opt-in (`nsa-journey` in this browser), with a delete button and a reset.

## Editing the content (for the team)

Open `journey-data.js`:

- **Add or edit a task:** use `T(id, phase, [start, end], {...})`. Windows are weeks before the intake, such as `'V+30'`, `'V'` or `'4'`, and negative numbers mean after the start. Set `dest` for country-only tasks, `deps` for tasks that should come first, `cond` for a rule in `journey-engine.js`, and `confirm: true` for "where applicable".
- **Sources:** each entry in `SOURCES` has `org`, `url`, `checked`, `review` and `status`.
- **Hide a task without deleting it:** set `status: 'pending'`.
- **Add a country:** add it to `DESTS`, give it a lead time in `planner-data.js` (`plan`), add its tasks, and add any sources.

Then run:

```bash
node tests/journey-engine.test.js
```

The tests fail if a task points to a missing source or dependency, or if any source's review date has passed.

## Not built, and why

- **Admin screen with role-based access and change history:** the site is static and has no server or login, so an admin screen here could not be secured. Until a backend exists, the content lives in one data file with review dates and automatic checks. A secure admin needs a backend, for example Supabase with row-level security, and these tables:

  | Table | Columns |
  |---|---|
  | `journey_phases` | id, order, name_bn, name_en, blurb |
  | `journey_tasks` | id, phase_id, dest[], win_start, win_end, deps[], cond, confirm, k, texts…, status, updated_by, updated_at |
  | `sources` | id, org, name, url, dest, checked_on, review_by, effective_date, status |
  | `content_history` | id, table, row_id, before, after, changed_by, changed_at |

  Roles: `editor` drafts, `reviewer` publishes. Students never write to these tables.
- **Account-based saving:** there are no accounts on the site. Guest saving uses the browser only.
- **Analytics:** none was added, because none is set up on the site and adding a provider needs your choice and a consent banner. The planner records nothing.
- **Destination photography:** the page uses the site's own SVG landmark drawings. Real photos need licensed images.
- **PDF:** made with the browser's Print → Save as PDF, so Bangla text renders correctly. Inside the Claude preview the print button may be blocked; the page then tells the student to use Ctrl+P.

## Tests run

- `node tests/journey-engine.test.js`: 13 passed. They cover content integrity, review dates, country filtering, "where applicable" defaults, English conditions, intake recalculation, student and official dates, progress counting, overdue items, dependencies, parallel work, the current phase and the no-destination case.
- Browser tests at 1440, 390, 360 (dark mode) and 820 px. Each covered:
  - setup → dashboard;
  - phase 7 Australian tasks and verified facts;
  - status change, undo and focus;
  - setup-derived status, a student date and the timeline;
  - switching to the UK (Australian statuses stop counting);
  - save, reload and resume;
  - the print report;
  - consent required, then the booking form prefilled and the handoff removed;
  - the Readiness Hub prefill and deleting saved data.

  No page errors and no horizontal overflow at any width. The only network requests were the page's own files.
- Regressions passed: the homepage, the Readiness Hub and the Course Finder.
