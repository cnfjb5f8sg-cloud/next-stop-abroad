# Website audit register

Started 22 December 2026. Statuses: **Fixed** (implemented and tested), **Explained** (cannot be a single verified figure; the page now says why and links the official reference), **Open** (still to do, with the reason).

## Round 1: how the audit was done
- **Pages:** index, planner, pr, courses, readiness, journey, english and world, each crawled at 1280, 820 and 390 px. The crawl checked console errors, failed requests, horizontal overflow, missing images, in-page anchors that point nowhere, cross-page anchors and clipped text.
- **Code scan:** every HTML and JS file was searched for "যাচাই বাকি / Pending verification", TODO, TBD, coming soon, placeholder, sample, prototype and "to be added".
- **Visual checks:** the problems you reported were inspected in screenshots.

| # | Location | Issue | Severity | Correction | Status |
|---|---|---|---|---|---|
| 1 | pr.html, occupation cards (Nursing, IT, Engineering, Teaching…) | Text and buttons overlapped, with narrow columns. Cause: `planner.css` defines `.cr` as a 13-column calendar row and the PR cards reused `.cr`. | High | Renamed the card class to `.occ` in pr.js and pr.css | Fixed |
| 2 | readiness.html, document library | Every card repeated "Answer the questions to see…" | Medium | Each card shows its own one-line description; the general hint appears once above the list | Fixed |
| 3 | pr.html, sticky section bar | 9 links + 4 country buttons; the last links were cut off | Medium | 7 short links (Timeline and Myths stay on the page) and a fade hint at the scroll edge | Fixed |
| 4 | index.html, floating Shuvo helper | Covered cards and buttons on phones | Medium | Hidden on screens ≤ 760 px | Fixed |
| 5 | Country guide: 14 facts marked "Pending verification" | Unexplained pending labels | High | Canada study permit CAD 150 and biometrics CAD 85 verified on the IRCC fee list. UK work hours verified in the Immigration Rules, Appendix Student ST26.1, with the nuance added (10 h only at a higher education provider; no work on part-time or other study). Intakes and Canada health cover relabelled "varies by institution/province". Rent ranges relabelled "estimate; no single official figure". | High | Fixed / Explained |
| 6 | Country guide, institutions tab | ~107 names each tagged "Details pending verification" | Medium | Tags removed; one official register link per country (Study Australia course finder, IRCC DLI list, Study with New Zealand, GOV.UK student sponsor register) plus Course Finder | Fixed |
| 7 | Homepage compare table | "CAD 150 ⁎ pending" | Medium | Now "CAD 150 + biometrics CAD 85", with the note updated | Fixed |
| 8 | Budget calculator defaults | Disagreed with verified figures elsewhere on the site (AU living 29,000 vs 29,710; AU visa 2,000 vs 2,500; CA living 22,000 vs 23,448; NZ visa 750 vs 850; UK visa 524 vs 558) | High | Defaults aligned with the checked country-guide figures. The label now says which figures are official and which are estimates. | Fixed |
| 9 | Intake Planner and PR data | Canada fees flagged pending | Medium | Marked with the IRCC fee list as the source | Fixed |
| 10 | English Proficiency Hub | Missing feature (new brief) | High | Built, with 55 categories, 44 sources and tests (see ENGLISH_HUB.md) | Fixed |
| 11 | Footer "Verified profile links to be added" | Social links unknown | Low | Needs the owner's real profile URLs; inventing them is not allowed | Open (needs owner) |
| 12 | Booking forms | Not connected to email or a database (prototype) | Info | Already stated honestly on the page; a live integration needs owner approval and an account | Open (needs owner) |
| 13 | Clean look on all pages | Other pages still used the older look | Info | Applied to planner, PR, courses, readiness and journey through `clean.css` (white hero with soft character panel, navy/orange tokens, thin borders, Manrope/Anek Bangla in place of Unbounded, light plan section). Before/after in docs/clean-before and docs/clean-after | Fixed (22 Dec 2026, on your go-ahead) |
| 14 | 3D world | No longer embedded on the clean homepage; still at world.html | Info | Your audit prompt asks to keep it, but you also earlier dropped the 3D concept | Open (needs your decision) |
| 15 | Courses data | 2 course records with status "pending" | Info | Hidden from students by design (review queue) | Explained |

## Phase 2: research done this round (primary sources, 22 Dec 2026)
- IRCC fee list.
- GOV.UK Immigration Rules, Appendix Student.
- GOV.UK Student visa, knowledge of English.
- Home Affairs English language page.
- All IELTS, PTE and TOEFL pages (see ENGLISH_HUB.md).

## Still open, with reasons
- **A full per-country re-verification of every figure** (tuition, processing times, PR and points rules, policy updates) was not repeated this round. Those datasets carry their own source links and checked dates (21 Dec 2026, review due 21 Mar 2027). The next round should re-check anything that changed after that date.
- **Some official sites block automated reading** (British Council, CRICOS, NZQA's new host), or the session's network does not allow them. Their pages are linked, not quoted.
- **Fees on IDP and Pearson** are shown only inside booking widgets, so the site links those fee pages instead of quoting figures.

## Tests after round 1
- Playwright suites pass: func, info, planner, s2, prt, crt, rdt, jt and the English hub suite (desktop, tablet, phone).
- Unit tests pass: readiness-rules (13) and journey-engine (13).
- The crawl shows no console errors and no page overflow at any of the three widths.

## Round 2: full re-verification (22 Dec 2026, later the same day)

### Automated fact check of every dataset
- **How it works:** every record in data.js, info.js, planner-data.js, pr-data.js, courses-data.js, readiness-rules.js and journey-data.js that carries an official link was collected (64 records, 86 source URLs). Each page was downloaded; Home Affairs pages embed their content as escaped JSON, which was decoded. Every number and written date each record claims was then searched for on its own source pages.
- **Results:** 234 numbers and 18 dates checked. Fewer than 15 were not found on the source page. Each was reviewed by hand:

| # | Record | Finding | Correction | Status |
|---|---|---|---|---|
| 16 | courses: Auckland Master of IT | Page lists 120, 180 or 240 points and full-time duration "Varies"; the site said "180 or 240 points" and assumed 1.5 years without saying so | Text now gives all three options and labels 1.5 years as the site's estimate for 180 points | Fixed |
| 17 | PR policy update: Canada study permit funds | CAD 22,895 → CAD 23,448 not on the linked study-permit page | Confirmed on IRCC's "Proof of financial support" page (from 1 September 2026); record now links that page | Fixed |
| 18 | Country guide UK family: IHS £776 | Not on the linked family page | Confirmed on GOV.UK "Immigration health surcharge: how much you pay"; source added | Fixed |
| 19 | Planner: Canada processing time "4 weeks, IRCC updated 9 December 2026" | The page is a live tool | Confirmed in IRCC's processing-time data: study permit, Bangladesh = 4 weeks, last updated 9 December 2026 | Verified |
| 20 | Courses: UNSW Term 1 2027 = 15 February | Not found in the first scan | Confirmed in UNSW's 2027 academic calendar (T1 15 Feb – 23 Apr) | Verified |
| 21 | Course yearly totals (UOW, Seneca) | 45,456, 43,776 and 19,770.04 are not on the pages | These are the site's own sums (per-session fee × 2) and the text says so | Explained |

### Calculators checked against official tables
- **Australian points test** (189/190/491): age, English, overseas and Australian employment (with the 20-point cap), education, specialist education, Australian study, Professional Year, community language, regional study, partner, and 190 (5) and 491 (15) nomination points all match Home Affairs' points tables.
- **Canadian CRS:** age (with and without spouse), education (Bachelor 112/120, Master 126/135, PhD 140/150) and first official language CLB rows (CLB 4–5: 6/6 up to CLB 10+: 32/34) match IRCC's CRS criteria page.

### Language and accessibility (all 7 pages, English mode, all sections expanded)
- No Bangla text leaks into English mode. The only Bangla character found is the taka sign ৳ next to amounts, which is correct in English too.
- Every image has alt text, every button and link has a name, every form field has a label, there is one h1 per page, and page titles and `lang` are correct.

### Sources still not machine-readable
- **Blocked homepages:** CRICOS, Study UK, UKCISA and NZQA homepages are blocked by this session's network, and Study with New Zealand rate-limited the check. They are used only as reference links, not as sources for any figure.

### Tests after round 2
- All suites pass: func, info, planner, s2, prt, crt, rdt, jt, the English hub suite, readiness-rules (13) and journey-engine (13).
