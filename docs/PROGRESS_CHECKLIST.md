# Next Stop Abroad: progress checklist

Use this file to resume work if a session is interrupted. Update it whenever a step finishes.
Last updated: 22 December 2026.

## Ground rules (always in force)
- Never invent facts, numbers or sources. Owner numbers allowed: 80K+ followers, 500+ students, 4 destinations.
- No guarantees of admission, visas, jobs or PR. Shuvo is not a registered migration agent.
- No document uploads, no payment or ID collection, nothing personal in URLs or analytics.
- Preview artifact updates are private. No production deployment without explicit approval.

## Done
- [x] Clean homepage look (homepage only): index.html, app.js, home.css. Preview updated (version 1797897852-fe2f).
- [x] Official sources opened for the English hub (ielts.org, pearsonpte.com, ets.org, Home Affairs, GOV.UK). Network hosts added with approval.

## In progress: English Proficiency Hub
- [x] english-data.js: shared data (sources, overviews, scoring, concordance, compare, TOEFL, roadmap, booking, fees, FAQ)
- [x] english-ielts.js: IELTS skills and every question category with solved examples (32)
- [x] english-pte.js: PTE skills and all 22 types + Personal Introduction (23)
- [x] english.html, english.css, english.js (Hub > Exam > Skill > Category; deep links; accordions; SVG graphics)
- [x] Link from Readiness Hub and homepage menu
- [x] Tests (scratchpad scripts/et.js) and docs/ENGLISH_HUB.md report
- [x] Preview update (version 1797900426-c682)

## Queued: complete website audit and self-correction (user prompt received 22 Dec 2026)
- [x] Phase 1: audit register (docs/AUDIT_REGISTER.md); preview updated after round 1 fixes
- [ ] Phase 2: research and verification per country (AU, NZ, CA, UK) from primary sources
- [x] Phase 3 (round 1): all 'pending verification' labels resolved (verified with source, or explained as varies/estimate); budget defaults aligned
- [x] Phase 3 (round 2): all datasets re-verified against sources on 22 Dec 2026 (234 numbers, 18 dates, AU points, CRS); next review 22 Mar 2027
- [ ] Phase 4: information architecture (3 levels: navigation, summaries, details on demand)
- [x] Phase 5 (round 1): Engineering/Teaching card overlap fixed (.cr class clash), checklist repetition fixed, PR sub-nav simplified, helper hidden on phones
- [x] Phase 6: technical QA (links, JS errors, accessibility, language switching, mobile/tablet/desktop)
- [x] Phase 7: second full audit (docs/AUDIT_REGISTER.md round 2), preview update

## Open decisions waiting for the user
- Which globe concept to build (globe-walk concepts image sent); 3D world currently not on the homepage.
- (Done) Clean look applied to all pages on 22 Dec 2026.

## 22 Dec 2026 (afternoon): strict review fixes and consultation form
- [x] Fix 1: one 10-phase journey everywhere; one checklist (Journey/Readiness); homepage steps, checklist and teaser removed
- [x] Fix 2: same grouped menu on every page (nav.js; sync_nav builds it from the homepage template)
- [x] Fix 3: guide tabs 10 → 5; planner university cards collapsible; PR directory starts on the chosen country; policy updates collapsible
- [x] Fix 4: guides.html with 8 practical guides and official sources (police clearance, scams, GS, English evidence, money, attestation, tax numbers, refusals)
- [ ] Fix 5: enter the profile once and reuse it across tools (not started)
- [x] Consultation form (consult.html) + Apps Script backend (apps-script/Code.gs), tested with an in-memory Google mock and end to end in the browser
- [x] Owner installed and deployed the script; URL set in consult-config.js; live checks passed (rejections, 3 labelled test rows, duplicate resend, notification email received)
- [ ] Owner: screenshot of the Website Enquiries columns for a final mapping check; then delete the 3 test rows

## 22 Dec 2026 (evening): homepage hero and videos
- [x] Full-screen light 3D hero (hero3.css, hero3.js, globe.js, globe-dots.js): rotating dot globe with routes from Dhaka, floating tickets, gentle character motion, pointer depth; reduced-motion respected; flags and tickets open the country guide
- [x] "Latest videos" slider right after the hero (videos.css, videos.js, videos-data.js, assets/yt/): 4 owner videos, arrows, dots, swipe, keyboard; opens YouTube in a new tab; "View all" goes to the channel
- [x] Owner approved the preview ("Looks good"); all suites pass
- [ ] Go live: owner to choose hosting (GitHub Pages or other) and give access
- [ ] Owner answers: is the consultation free? social media links? remove "prototype" wording?
- [ ] Fix 5 (shared profile) still not started
