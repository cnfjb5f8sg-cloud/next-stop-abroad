/**
 * Next Stop Abroad: website consultation enquiries → Google Sheets.
 *
 * Install this script FROM the spreadsheet that already holds the Google Form responses
 * (Extensions → Apps Script). It only ever writes to its own tab, "Website Enquiries";
 * the Form responses tab, other tabs, formulas and the Form itself are never read or changed.
 *
 * No secret is needed in the website: the web app URL only accepts well-formed enquiries,
 * validates every field here on the server, and rate-limits and de-duplicates submissions.
 *
 * Optional settings (Project Settings → Script properties):
 *   NOTIFY_EMAIL  – address that receives a short email for each new enquiry (leave empty to disable)
 *   ALLOWED_ORIGIN – not enforceable by Apps Script; kept for documentation only
 */

var SHEET_NAME = 'Website Enquiries';
var HEADERS = [
  'Enquiry ID', 'Submitted at (Asia/Dhaka)', 'Lead source', 'Lead status',
  'Full name', 'WhatsApp', 'Email', 'Country of residence', 'Current visa', 'Visa expiry',
  'Highest qualification', 'GPA/CGPA', 'Grading scale', 'Passing year', 'Academic background',
  'English test status', 'English test', 'Overall score', 'Lowest band/score', 'Test date (if booked)',
  'Preferred destination', 'Study level', 'Preferred subject', 'Target intake',
  'Budget amount', 'Budget currency', 'Financial readiness',
  'Previous visa refusal', 'Refusal details',
  'Preferred consultation date', 'Preferred time window', 'Time zone',
  'Message', 'Consent given', 'Consent text version', 'Site language', 'Submission key'
];

var LIMITS = { globalPer10Min: 40, perContactPerDay: 3, dupWindowMin: 10 };

var ENUMS = {
  residence: ['Bangladesh', 'Australia', 'Canada', 'New Zealand', 'United Kingdom', 'Other'],
  qualification: ['SSC / O Level', 'HSC / A Level', 'Diploma', "Bachelor's", "Master's", 'PhD', 'Other'],
  scale: ['4', '5', '10', '100', 'Other'],
  engStatus: ['Not taken yet', 'Booked', 'Taken', 'Not sure what I need'],
  engTest: ['IELTS Academic', 'IELTS for UKVI', 'PTE Academic', 'TOEFL iBT', 'Other'],
  destination: ['Australia', 'Canada', 'New Zealand', 'United Kingdom', 'Not sure yet'],
  level: ['Foundation / Diploma', "Bachelor's", "Master's", 'PhD', 'Not sure yet'],
  currency: ['BDT', 'AUD', 'CAD', 'NZD', 'GBP', 'USD'],
  readiness: ['Funds are ready', 'Arranging funds', 'Need guidance'],
  refusal: ['No', 'Yes', 'Prefer not to say'],
  window: ['Morning (9am–12pm)', 'Afternoon (12pm–5pm)', 'Evening (5pm–9pm)', 'Any time'],
  lang: ['bn', 'en']
};

function doGet() {
  return json_({ ok: true, service: 'nsa-website-enquiries', time: new Date().toISOString() });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = parse_(e);
    if (!body) return json_({ ok: false, code: 'bad_request', message: 'Invalid request.' });

    // Spam traps: a hidden field real people never fill, and a minimum time on the form.
    if (body.website) return json_({ ok: false, code: 'rejected', message: 'Submission rejected.' });
    if (!(Number(body.elapsedMs) >= 8000)) return json_({ ok: false, code: 'too_fast', message: 'Please take a moment to complete the form.' });

    var v = validate_(body);
    if (v.errors.length) return json_({ ok: false, code: 'invalid', fields: v.errors, message: 'Some answers need checking.' });
    var d = v.data;

    var cache = CacheService.getScriptCache();
    // Duplicate: the same submission key (double click, retry, refresh).
    var prev = cache.get('key:' + d.submissionKey);
    if (prev) return json_({ ok: true, duplicate: true, id: prev, message: 'Already received.' });

    // Rate limits (Apps Script cannot see IP addresses, so limits are global and per contact).
    var g = Number(cache.get('global') || 0);
    if (g >= LIMITS.globalPer10Min) return json_({ ok: false, code: 'busy', message: 'Too many enquiries right now. Please try again in a few minutes.' });
    var contactKey = 'c:' + digits_(d.whatsapp) + ':' + d.email.toLowerCase();
    var c = Number(cache.get(contactKey) || 0);
    if (c >= LIMITS.perContactPerDay) return json_({ ok: false, code: 'limit', message: 'We already have your enquiries from today. We will contact you soon.' });

    lock.waitLock(20000);
    var sheet = sheet_();
    // Same person again within a few minutes counts as a duplicate too.
    var recent = cache.get('recent:' + contactKey);
    if (recent) return json_({ ok: true, duplicate: true, id: recent, message: 'Already received.' });

    var id = newId_(sheet);
    var now = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd HH:mm:ss');
    var row = [
      id, now, 'Next Stop Abroad Website', 'New Enquiry',
      d.fullName, d.whatsapp, d.email, d.residence, d.visa, d.visaExpiry,
      d.qualification, d.gpa, d.scale, d.passingYear, d.background,
      d.engStatus, d.engTest, d.engOverall, d.engLowest, d.engDate,
      d.destination, d.level, d.subject, d.intake,
      d.budget, d.currency, d.readiness,
      d.refusal, d.refusalDetails,
      d.prefDate, d.prefWindow, d.timeZone,
      d.message, 'Yes', d.consentVersion, d.lang, d.submissionKey
    ].map(safe_);
    sheet.appendRow(row);
    SpreadsheetApp.flush();

    // Confirm the row really landed before saying so.
    var last = sheet.getRange(sheet.getLastRow(), 1).getValue();
    if (String(last) !== id) return json_({ ok: false, code: 'not_saved', message: 'We could not confirm your enquiry was saved. Please try again.' });

    cache.put('key:' + d.submissionKey, id, 21600);
    cache.put('recent:' + contactKey, id, LIMITS.dupWindowMin * 60);
    cache.put(contactKey, String(c + 1), 86400);
    cache.put('global', String(g + 1), 600);
    lock.releaseLock();

    notify_(id, d);
    return json_({ ok: true, id: id });
  } catch (err) {
    return json_({ ok: false, code: 'server_error', message: 'Something went wrong on our side. Your enquiry was not saved.' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------------- helpers ---------------- */

function parse_(e) {
  try {
    if (!e || !e.postData || !e.postData.contents || e.postData.contents.length > 20000) return null;
    var b = JSON.parse(e.postData.contents);
    return (b && typeof b === 'object') ? b : null;
  } catch (x) { return null; }
}

function str_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 200); }
function digits_(s) { return String(s || '').replace(/\D/g, ''); }

function validate_(b) {
  var errors = [], d = {};
  function req(name, val, ok) { if (!ok) errors.push(name); d[name] = val; }
  function opt(name, val) { d[name] = val; }
  function oneOf(list, v) { return list.indexOf(v) >= 0; }

  req('fullName', str_(b.fullName, 100), str_(b.fullName).length >= 2);
  var wa = str_(b.whatsapp, 25);
  req('whatsapp', wa, /^\+\d[\d\s-]{6,20}$/.test(wa) && digits_(wa).length >= 8 && digits_(wa).length <= 15);
  var em = str_(b.email, 120);
  req('email', em, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em));
  req('residence', str_(b.residence, 40), oneOf(ENUMS.residence, str_(b.residence)));
  var abroad = d.residence && d.residence !== 'Bangladesh';
  opt('visa', abroad ? str_(b.visa, 80) : '');
  opt('visaExpiry', abroad && /^\d{4}-\d{2}-\d{2}$/.test(str_(b.visaExpiry)) ? str_(b.visaExpiry) : '');

  req('qualification', str_(b.qualification, 40), oneOf(ENUMS.qualification, str_(b.qualification)));
  var gpa = str_(b.gpa, 10);
  req('gpa', gpa, /^\d{1,3}(\.\d{1,2})?$/.test(gpa));
  req('scale', str_(b.scale, 10), oneOf(ENUMS.scale, str_(b.scale)));
  var py = Number(b.passingYear), thisYear = new Date().getFullYear();
  req('passingYear', String(py), py >= 1980 && py <= thisYear + 2);
  req('background', str_(b.background, 120), str_(b.background).length >= 2);

  req('engStatus', str_(b.engStatus, 40), oneOf(ENUMS.engStatus, str_(b.engStatus)));
  var hasTest = d.engStatus === 'Taken' || d.engStatus === 'Booked';
  if (hasTest) req('engTest', str_(b.engTest, 40), oneOf(ENUMS.engTest, str_(b.engTest))); else opt('engTest', '');
  opt('engOverall', d.engStatus === 'Taken' ? str_(b.engOverall, 10) : '');
  opt('engLowest', d.engStatus === 'Taken' ? str_(b.engLowest, 10) : '');
  if (d.engStatus === 'Taken') { if (!/^\d{1,3}(\.\d)?$/.test(d.engOverall)) errors.push('engOverall'); }
  opt('engDate', d.engStatus === 'Booked' && /^\d{4}-\d{2}-\d{2}$/.test(str_(b.engDate)) ? str_(b.engDate) : '');

  req('destination', str_(b.destination, 40), oneOf(ENUMS.destination, str_(b.destination)));
  req('level', str_(b.level, 40), oneOf(ENUMS.level, str_(b.level)));
  req('subject', str_(b.subject, 100), str_(b.subject).length >= 2);
  req('intake', str_(b.intake, 20), /^\d{4}-\d{2}$|^Not sure$/.test(str_(b.intake)));
  var budget = str_(b.budget, 15);
  req('budget', budget, /^\d{1,12}$/.test(digits_(budget)) && digits_(budget).length > 0);
  d.budget = digits_(budget);
  req('currency', str_(b.currency, 5), oneOf(ENUMS.currency, str_(b.currency)));
  req('readiness', str_(b.readiness, 40), oneOf(ENUMS.readiness, str_(b.readiness)));
  var rf = str_(b.refusal, 30);
  opt('refusal', oneOf(ENUMS.refusal, rf) ? rf : '');
  opt('refusalDetails', d.refusal === 'Yes' ? str_(b.refusalDetails, 150) : '');

  opt('prefDate', /^\d{4}-\d{2}-\d{2}$/.test(str_(b.prefDate)) ? str_(b.prefDate) : '');
  req('prefWindow', str_(b.prefWindow, 40), oneOf(ENUMS.window, str_(b.prefWindow)));
  opt('timeZone', str_(b.timeZone, 60));
  opt('message', str_(b.message, 1000));
  req('consent', true, b.consent === true);
  opt('consentVersion', str_(b.consentVersion, 20));
  opt('lang', oneOf(ENUMS.lang, str_(b.lang)) ? str_(b.lang) : 'bn');
  req('submissionKey', str_(b.submissionKey, 64), /^[A-Za-z0-9-]{16,64}$/.test(str_(b.submissionKey)));
  return { errors: errors, data: d };
}

// Stop spreadsheet formula injection: text that starts like a formula is stored as plain text.
function safe_(v) { var s = String(v == null ? '' : v); return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function newId_(sheet) {
  var date = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyyMMdd');
  var n = Math.max(1, sheet.getLastRow()); // header row counts as 1
  var rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return 'NSA-' + date + '-' + ('0000' + n).slice(-4) + '-' + rand;
}

function notify_(id, d) {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (!to) return;
  try {
    MailApp.sendEmail({
      to: to,
      subject: 'New website enquiry ' + id + ': ' + d.fullName + ' (' + d.destination + ')',
      body: 'A new consultation enquiry was saved in the "' + SHEET_NAME + '" tab.\n\n' +
        'ID: ' + id + '\nName: ' + d.fullName + '\nWhatsApp: ' + d.whatsapp + '\nEmail: ' + d.email +
        '\nDestination: ' + d.destination + ' · ' + d.level + ' · ' + d.subject + '\nIntake: ' + d.intake +
        '\nPreferred time: ' + (d.prefDate || 'any date') + ' · ' + d.prefWindow + ' (' + d.timeZone + ')\n\n' +
        'Open the spreadsheet for full details.'
    });
  } catch (x) { /* the row is already saved; a failed email must not undo it */ }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the Apps Script editor (choose "testEmail" next to Run) to check notifications.
// The Execution log shows the address it used and any error.
function testEmail() {
  var to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  Logger.log('NOTIFY_EMAIL = ' + to);
  if (!to) { Logger.log('No NOTIFY_EMAIL script property found.'); return; }
  MailApp.sendEmail(to, 'Next Stop Abroad: test notification', 'If you can read this, website enquiry emails will reach you.');
  Logger.log('Test email sent. Remaining daily quota: ' + MailApp.getRemainingDailyQuota());
}
