# Next Stop Abroad — Website Prototype

Sydney-based study-abroad guidance for Bangladeshi and international students: Australia, Canada, New Zealand and the United Kingdom.

A static, bilingual (বাংলা / English) prototype. It uses plain HTML, CSS and JavaScript, has no build step, and needs no server code.

## What's inside

| File | Purpose |
|---|---|
| `index.html` | All page sections and markup |
| `style.css` | Design, layout, animation, mobile and reduced-motion rules |
| `data.js` | Content: countries, budgets, careers, journey steps, services |
| `info.js` | Checked visa, work, family and entry facts, pre-departure checklist, FAQ (as of 21 Dec 2026) |
| `app.js` | Language toggle, layered parallax hero, guides, tools, booking |
| `planner.html` · `planner.css` · `planner.js` · `planner-data.js` | Intake Planner page: intakes, calendar, application steps, money, visa processing comparison, personal study plan |
| `planner-dir.js` | Intake Planner stage 2: 15 verified institution intake records and 5 scholarships |
| `pr.html` · `pr.css` · `pr.js` · `pr-data.js` | PR & Settlement Explorer: country dashboards, 31-visa directory, pathways, AU points / CRS / NZ SMC calculators, Express Entry draws, timeline, comparison, careers, policy updates, myths |
| `courses.html` · `courses.css` · `courses.js` · `courses-data.js` | Course & University Finder: verified course records, filters, details, compare up to 4 (print/PDF), match check, university directory, cost calculator, shortlist, consultation message |
| `readiness.html` · `readiness.css` · `readiness.js` | Study Abroad Readiness Hub page: questionnaire, document checklist, results, print, consultation request |
| `journey.html` · `journey.css` · `journey.js` | Student Journey Planner: setup, dashboard, 10-phase roadmap, task cards, timeline, printable report, save and resume, consultation handoff |
| `journey-data.js` | Journey phases, tasks, timing windows and official sources (the one file to edit) |
| `journey-engine.js` | Journey rules: applicability, suggested dates, dependencies, progress, next action |
| `tests/journey-engine.test.js` | Journey engine and content tests: `node tests/journey-engine.test.js` |
| `readiness-rules.js` | Readiness Hub catalogue (31 documents) and decision rules, kept separate from the page |
| `tests/readiness-rules.test.js` | Rule and calculation tests: `node tests/readiness-rules.test.js` |
| `scenes.js` | Small landmark scenes shared by the subpages |
| `english.html` · `english.css` · `english.js` | English Proficiency Hub (inside the Readiness Hub): IELTS, PTE and TOEFL explorer with every question type, solved examples, scoring, concordance, booking, fees and FAQ |
| `english-data.js` · `english-ielts.js` · `english-pte.js` | Hub content with official sources and checked dates (the files to edit) |
| `home.css` | Clean homepage look (loaded by index.html only) |
| `consult.html` · `consult.js` · `consult.css` · `consult-config.js` | Consultation form (5 steps + review) that saves to Google Sheets through `apps-script/Code.gs`; set the web app URL in `consult-config.js` |
| `apps-script/Code.gs` | Google Apps Script backend: validates, de-duplicates, rate-limits and appends to the "Website Enquiries" tab; optional email notification (setup: `docs/CONSULTATION_SETUP.md`) |
| `guides.html` · `guides.js` · `guides-data.js` | Practical guides: police clearance, scams, Genuine Student, English evidence, money, attestation, tax numbers, refusals |
| `nav.js` | Shared menu dropdowns for the subpages |
| `tests/apps-script.test.js` | Backend tests with an in-memory Google mock: `node tests/apps-script.test.js` |
| `clean.css` | Clean look for the subpages (planner, PR, courses, readiness, journey), loaded last on each |
| `world.html` · `world.css` · `world.js` | Shuvo’s Study Abroad World: interactive 3D world (full screen; no longer embedded on the clean homepage) |
| `world-character.js` | Procedural, articulated 3D clay character of Sharowar Shuvo (replaceable by a rigged GLB later) |
| `world-scene.js` | The 3D world: airport island, four country islands, bridges, landmarks and ambient life (Three.js r128 from cdnjs) |
| `assets/` | Founder images: the 3D character and the photo |
| `docs/HERO_IMAGE_PROMPTS.md` | Prompts for generating optional photoreal hero layers |
| `docs/INTAKE_PLANNER_STAGE1.md` | Intake Planner stage 1 report: sources, verification, limitations |
| `docs/STUDY_ABROAD_WORLD.md` | The 3D world: what it does, tests, limitations |
| `docs/ENGLISH_HUB.md` | English Proficiency Hub: coverage, sources, limits, tests |
| `docs/PROGRESS_CHECKLIST.md` | Resume point for unfinished work |
| `docs/JOURNEY_PLANNER.md` | Journey Planner notes and content editing guide |
| `docs/NEW_SEGMENTS_REPORT.md` | Report for Intake Planner stage 2, PR Explorer, Course Finder and Readiness Hub |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main`, then `/ (root)`, and save.

## Prototype status — read before going live

- The homepage budget tool still uses **sample** figures marked "verification pending". The Planner, PR Explorer, Course Finder and Readiness Hub use facts checked on official pages on 21 December 2026, each with its source link; recheck them before launch and regularly after.
- The booking forms only build a WhatsApp message link. They store and send nothing by themselves, and say so.
- The Readiness Hub keeps answers in memory; device saving is opt-in and expires after 30 days. Answers never go into URLs or any request.
- Supabase, Gmail, Google Sheets and the WhatsApp API are **not connected**.
- Social media links are placeholders.
- Next Stop Abroad provides education guidance only. Migration advice is provided by registered migration agents. No admission, visa or PR outcome is guaranteed.

## Security

Never commit any of these to this repository:
- API keys, database passwords or other credentials (`.env` files are ignored)
- student documents or personal data

© Next Stop Abroad. All rights reserved.
