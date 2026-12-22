# English Proficiency Hub: implementation report

Built 22 December 2026. Page: `english.html`, linked from the Readiness Hub (card and section link) and from the homepage “প্রস্তুতি / Get ready” menu. In the shared nav it sits under Readiness Hub.

## What it covers
- **Hub > Exam > Skill > Question category > Explanation.** Deep links such as `english.html#ielts/reading/tfng` or `#pte/speaking/ras`.
- **IELTS Academic:** all 11 Reading types, all 6 Listening types, 7 Writing Task 1 visual formats, 5 Task 2 preparation categories (labelled as teaching classifications, not official modules), and the 3 Speaking parts. That makes 32 categories.
- **PTE Academic:** all 22 scored question types plus the unscored Personal Introduction, which makes 23. Pearson's Part 1 Speaking & Writing is shown as separate Speaking (7) and Writing (2) for clarity, and the page says so.
- **Every category has:** what it means, what appears in the exam, expected response, timing/limits, one or two original solved examples with the answer visible, why, marking rules, common mistakes, tips and the official source.
- **Overviews:**
  - IELTS: provider, Academic vs General Training, IELTS for UKVI, delivery modes (including Writing on Paper from mid-2026), test day and ID, results and sharing, retakes and One Skill Retake.
  - PTE: format, the two newer task types, UKVI, ID, results, retakes, rescoring and cancellation.
- **Scoring:**
  - IELTS: band meanings 0–9; overall rounding with the fixed L6.5/R6/W6/S6.5 → 6.25 → 6.5 example; the official indicative raw-mark table as published (only 4 rows per test); criteria.
  - PTE: 10–90; the overall is not an average; partial credit; −1 marking in three types; AI plus human review; skill matrix for all 22 types.
- **Comparison:**
  - Pearson's July 2025 IELTS–PTE concordance, overall and per skill, 4.5–9.0, shown as an SVG chart and a table, with warnings: approximate only, not visa criteria.
  - An IELTS vs PTE side-by-side table and a "which might suit you" section, with no "easier" claim.
- **TOEFL iBT (supplement):** 2026 structure, the 1–6 scale (since 21 January 2026) with comparable 0–120 reporting for two years, results and validity, the Australian visa caveats, and ETS's TOEFL-to-IELTS table.
- **Preparation:**
  - a 10-step illustrated roadmap;
  - official booking steps for IELTS and PTE;
  - a reminder that the site never collects ID or payment.
- **Fees by country (BD, AU, NZ, UK, CA):**
  - TOEFL fees in USD from ETS's official fee data.
  - IELTS and PTE link to the official fee or booking pages, because both providers show prices only after you choose a location or date. No figures were guessed.
- **Also:** 11 FAQs and 44 official sources, each with a checked date.

## Sources verified (opened and read on 22 Dec 2026)
- **ielts.org:** format pages for all four sections, Academic, General Training, scoring in detail, ways to take IELTS, Writing on Paper update, fast results, sharing results, One Skill Retake, IELTS for UKVI, test day, cancellations/remarks, booking, test centres, sample questions.
- **pearsonpte.com:** PTE Academic, the Speaking & Writing, Reading and Listening question pages, scoring, UKVI, test centres and fees, the booking guide, the Score Guide PDF (concordance updated July 2025), the Test Taker Handbook PDF (July 2025) and the concordance study summary PDF (July 2025).
- **ets.org:** test content, understanding scores, the score scale update (CEFR and IELTS tables), registration fees (and the official fee JSON it loads).
- **Government:**
  - Home Affairs English language page (online tests not accepted; "Taking TOEFL for Australia");
  - GOV.UK Student visa knowledge of English (a Higher Education Provider can assess English itself).

## Unresolved or limited, with reasons
- **IELTS and PTE fees:** shown as links. IDP and Pearson load prices in booking widgets after a location is chosen, and British Council sites refuse automated readers (HTTP 403). No numbers were estimated.
- **IELTS Australia prices page (ielts.com.au):** linked but not read. The host is not on this session's allowed list; the URL comes from IDP's own redirect.
- **IELTS Listening transfer/checking time:** IELTS's General Training page states 10 extra minutes to transfer answers on paper. The Academic computer page gives no checking time, so none is claimed.
- **PTE item counts:** taken from the Score Guide. Summarize Written Text shows 2 and Summarize Spoken Text 1 there; counts can vary by test form.
- **Character asset:** the approved 3D character holds a globe and tablet, and no version without them exists. A head-and-shoulders crop (`assets/shuvo-bust.webp`) shows neither. No animation asset exists, so the portrait is static.

## Exclusions respected
- No practice tests, quizzes, answer inputs, recording, audio player, marking, score calculator, progress tracking, dashboard, payment or upload.
- The automated test confirms there are zero input, textarea, select, form, audio and video elements.
- Only `nsa-lang` is stored. The only hosts contacted are the Google Fonts hosts.

## Files
- **New:** `english.html`, `english.css`, `english.js`, `english-data.js`, `english-ielts.js`, `english-pte.js`, `assets/shuvo-bust.webp`, `docs/english-hub-*.png`.
- **Changed:** `readiness.html`, `readiness.css` (link card and section link), `index.html` (menu item).

## Tests
- A Playwright suite runs at desktop, tablet and phone sizes, all passing. It checks:
  - every one of the 55 categories opens with 7 sections, a solved example, a visible answer and a source;
  - the deep link for each category, and deep links on fresh load;
  - tab keyboard navigation;
  - scoring tables, the concordance chart and table, the TOEFL tables and the fee selector;
  - FAQ, sources, external link attributes, language switching, no Bangla visible in English mode, no overflow, no console errors and no non-font hosts.
- Existing suites still pass: func, info, rdt, jt, readiness-rules (13), journey-engine (13).
- 41 of 44 source URLs return 200. The other 3 are the link-only pages explained above.
