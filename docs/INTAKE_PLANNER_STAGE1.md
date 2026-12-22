# Intake Planner — Stage 1 report

Prepared 21 December 2026.

## What Stage 1 delivers

Stage 1 is a separate page, `planner.html`. The homepage links to it from the navigation and from a teaser section. It runs as static HTML, CSS and JavaScript, so it needs no server, login or database.

| Section | What it does |
|---|---|
| Landing | Heading, 3D character with a floating intake calendar and document cards, four country cards with landmark scenes |
| 1 · Intake explorer | Calendar structure, common intake months and differences between institution types, per country |
| 2 · Academic calendar | 12-month view of all four countries, or one country with suggested application and visa windows and the student's saved plan |
| 3 · Application steps | Expandable milestones: Australia 18, Canada 17, New Zealand 15, UK 18. Each covers what it is, why it matters, when to start, what you need and a common mistake. Includes a glossary and an offer-letter checklist |
| 4 · Money | Actual expenses kept separate from required visa evidence, with taka conversion at a rate the student enters |
| 5 · Visa | When to apply, plus a sourced and dated comparison of processing times |
| 6 · Build my study plan | Counts back from the start month to produce a dated roadmap. Flags late intakes and suggests the next workable ones. Saves in the browser, exports `.ics` and prints to PDF |
| 7 · Before you fly | Links to the homepage checklist |

## Changed files

| File | Change |
|---|---|
| `planner.html` | New page |
| `planner.css` | New styles for the planner |
| `planner-data.js` | Planner content, official figures, sources and milestone explanations |
| `planner.js` | Planner logic: calendar, steps, money, visa table, plan generator, `.ics`, print |
| `index.html` | "Intake Planner" nav link and teaser section |
| `style.css` | Teaser styles |
| `app.js` | Fix: the hero type stayed hidden after scrolling back to the top |

## Visa processing verification report

| Country | Figure shown | Type of figure | Source | Source date |
|---|---|---|---|---|
| Australia | Processing starts within 1–4 weeks (Priority 1), 5–8 weeks (Priority 2) or 9–12 weeks (Priority 3) of lodgement | Target for starting processing. This is not a decision time | Home Affairs, Student visa processing priorities | Page updated 5 Nov 2026 |
| Canada | 4 weeks for applicants from Bangladesh | IRCC published processing time. IRCC says it is not a maximum or a guarantee | IRCC processing-times data (study, BD) | IRCC updated 9 Dec 2026 |
| New Zealand | 80% of applications within 5 weeks | Percentile | Immigration NZ, Fee Paying Student Visa | Checked 21 Dec 2026 |
| UK | Usually within 3 weeks from outside the UK | Government standard time | GOV.UK, Student visa | Checked 21 Dec 2026 |

Not verified:
- **Australia median:** the "about 14 days" figure from the brief is not published on the pages we could read. The Home Affairs global processing-times tool could not be read automatically from this environment. The page says so and links to the tool.

## Other official figures used (checked 21 Dec 2026)

**Australia**
- Visa fee from AUD 2,500.
- Living costs AUD 29,710 a year, plus AUD 2,000 travel.
- Alternative family income evidence of AUD 87,856 a year.

**Canada**
- First-year living costs CAD 23,448 (outside Quebec, from 1 September 2026).
- PAL/TAL not needed for a master's or PhD at a public DLI.

**New Zealand**
- Visa fee NZD 850 and living costs NZD 20,000 a year.
- Under the Approval in Principle (AIP) option, the deadline is usually 14 days.
- The Funds Transfer Scheme covers China, India, Nepal, the Philippines, Sri Lanka and Vietnam. Bangladesh is not listed.

**UK**
- Visa fee £558 and IHS £776 a year.
- Living costs £1,570 a month in London or £1,203 a month outside, for up to 9 months.
- 28-day holding rule.
- Apply up to 6 months before the course.
- TB test required for Bangladesh.

## Still marked "pending verification"

- Canada study permit fee (CAD 150) and biometrics fee (CAD 85). IRCC's fee page could not be read.
- Intake months, which are general patterns only.

## Remaining stages

**Stage 2: data**
- Institution intake and deadline directory, starting with five institutions per country.
- Verified scholarships.
- Australia median processing time.

Deadlines for 2027–2028 that have not been published will show as "not yet published", not copied from earlier years.

**Stage 3: needs a database and accounts**
- Student accounts and dashboard.
- Saved plans across devices.
- Email or WhatsApp reminders and Google Calendar sync.
- Admin verification workflow and weekly source monitoring.

Suggested backend: Supabase (PostgreSQL with row-level security). No credentials are needed or stored in Stage 1.

## Known limitations

- The plan counts from the first day of the intake month. The real start date is on each offer.
- Plans, ticks and exchange rates are stored only in the student's browser.
- Taka conversion uses a rate the student enters. No live exchange rate is fetched.
- The `.ics` download and print-to-PDF depend on the browser allowing downloads and printing.
