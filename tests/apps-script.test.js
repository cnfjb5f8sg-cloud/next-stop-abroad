// Tests for apps-script/Code.gs (run: node tests/apps-script.test.js)
const { makeEnv } = require('./apps-script-mock');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('FAIL:', m); } };
const good = (o = {}) => Object.assign({
  fullName: 'TEST ENQUIRY – please ignore', whatsapp: '+8801712345678', email: 'test@example.com', residence: 'Bangladesh',
  qualification: "Bachelor's", gpa: '3.50', scale: '4', passingYear: '2024', background: 'CSE',
  engStatus: 'Taken', engTest: 'IELTS Academic', engOverall: '6.5', engLowest: '6',
  destination: 'Australia', level: "Master's", subject: 'Data Science', intake: '2027-07',
  budget: '3000000', currency: 'BDT', readiness: 'Arranging funds', refusal: 'No',
  prefWindow: 'Evening (5pm–9pm)', timeZone: 'Asia/Dhaka', message: 'Hello', consent: true,
  consentVersion: '2026-12-22', lang: 'bn', submissionKey: 'abcdef12-3456-7890-abcd-ef1234567890', elapsedMs: 60000, website: ''
}, o);

// 1. a valid enquiry is saved in its own tab with the right columns
let E = makeEnv({ notify: 'owner@example.com' });
let r = E.post(good());
ok(r.ok && /^NSA-20261222-\d{4}-[A-Z0-9]{4}$/.test(r.id), 'valid enquiry saved with an ID ' + JSON.stringify(r));
const sh = E.sheets['Website Enquiries'];
ok(sh && sh.data.length === 2, 'Website Enquiries tab created with header + 1 row');
ok(JSON.stringify(sh.data[0]) === JSON.stringify(E.HEADERS), 'headers written');
const row = Object.fromEntries(E.HEADERS.map((h, i) => [h, sh.data[1][i]]));
ok(row['Lead source'] === 'Next Stop Abroad Website' && row['Lead status'] === 'New Enquiry', 'lead source and status');
ok(row['Full name'] === 'TEST ENQUIRY – please ignore' && row['WhatsApp'] === "'+8801712345678" && row['Email'] === 'test@example.com', 'contact fields mapped');
ok(row['GPA/CGPA'] === '3.50' && row['Grading scale'] === '4' && row['Passing year'] === '2024', 'academic fields mapped');
ok(row['English test'] === 'IELTS Academic' && row['Overall score'] === '6.5' && row['Lowest band/score'] === '6', 'English fields mapped');
ok(row['Preferred destination'] === 'Australia' && row['Target intake'] === '2027-07' && row['Budget amount'] === '3000000' && row['Budget currency'] === 'BDT', 'plan fields mapped');
ok(row['Consent given'] === 'Yes' && row['Submission key'] === good().submissionKey, 'consent and key mapped');
ok(row['Current visa'] === '' && row['Visa expiry'] === '', 'visa fields blank for Bangladesh residents');
ok(E.sheets['Form Responses 1'].data.length === 2 && E.sheets['Form Responses 1'].data[1][1] === 'Existing Person', 'existing Google Form responses untouched');
ok(E.mails.length === 1 && E.mails[0].to === 'owner@example.com' && /New website enquiry NSA-/.test(E.mails[0].subject), 'notification email sent');

// 2. duplicates: same key, and same person again within minutes
r = E.post(good());
ok(r.ok && r.duplicate && sh.data.length === 2, 'same submission key is not saved twice');
r = E.post(good({ submissionKey: 'zzzzzzzz-3456-7890-abcd-ef1234567890' }));
ok(r.ok && r.duplicate && sh.data.length === 2, 'same contact within minutes is treated as a duplicate');

// 3. spam traps and validation
E = makeEnv();
ok(E.post(good({ website: 'http://spam' })).code === 'rejected', 'honeypot rejected');
ok(E.post(good({ elapsedMs: 2000 })).code === 'too_fast', 'too-fast submission rejected');
let v = E.post(good({ whatsapp: '01712345678', email: 'bad', consent: false }));
ok(v.code === 'invalid' && v.fields.includes('whatsapp') && v.fields.includes('email') && v.fields.includes('consent'), 'invalid fields reported ' + JSON.stringify(v.fields));
ok(E.post(good({ destination: 'Mars' })).code === 'invalid', 'unknown option rejected');
ok(E.post('not json').code === 'bad_request', 'malformed body rejected');
ok(!E.sheets['Website Enquiries'], 'nothing written for rejected submissions');

// 4. conditional fields and residence abroad
E = makeEnv();
r = E.post(good({ residence: 'Australia', visa: 'Student (500)', visaExpiry: '2027-03-01', engStatus: 'Not taken yet', engTest: 'PTE Academic', engOverall: '79' }));
const rw = Object.fromEntries(E.HEADERS.map((h, i) => [h, E.sheets['Website Enquiries'].data[1][i]]));
ok(r.ok && rw['Current visa'] === 'Student (500)' && rw['Visa expiry'] === '2027-03-01', 'visa fields kept for residents abroad');
ok(rw['English test'] === '' && rw['Overall score'] === '', 'English test fields cleared when not taken');

// 5. formula injection is neutralised
E = makeEnv();
r = E.post(good({ fullName: '=HYPERLINK("http://x")', message: '+cmd' }));
const ri = Object.fromEntries(E.HEADERS.map((h, i) => [h, E.sheets['Website Enquiries'].data[1][i]]));
ok(ri['Full name'].startsWith("'=") && ri['Message'].startsWith("'+"), 'formula-like text stored as plain text');

// 6. rate limit per contact per day
E = makeEnv();
for (let i = 0; i < 3; i++) { E.cache.delete('recent:c:8801712345678:test@example.com'); E.post(good({ submissionKey: 'key' + i + 'xxxxxxxxxxxxxxxxxxxx' })); }
E.cache.delete('recent:c:8801712345678:test@example.com');
ok(E.post(good({ submissionKey: 'key9xxxxxxxxxxxxxxxxxxxx' })).code === 'limit', 'more than 3 a day from one contact is limited');

// 7. no notification when no recipient is configured; storage failure is reported, not hidden
E = makeEnv();
E.post(good()); ok(E.mails.length === 0, 'no email without NOTIFY_EMAIL');
E = (() => { const m = require('./apps-script-mock').makeEnv; return m({ failAppend: true }); })();
r = E.post(good());
ok(!r.ok && r.code === 'server_error', 'a failed save returns an error, never success');

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
