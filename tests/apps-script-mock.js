// A small in-memory stand-in for the Google Apps Script services Code.gs uses,
// so the real Code.gs can be tested without a Google account.
const fs = require('fs'), vm = require('vm'), path = require('path');

function makeEnv(opts = {}) {
  const sheets = {};
  const mkSheet = (name, rows = []) => {
    const data = rows.map(r => r.slice());
    const sh = {
      name, data,
      getLastRow: () => data.length,
      appendRow: r => { if (opts.failAppend) throw new Error('quota'); data.push(r.slice()); },
      getRange: (r, c, nr = 1, nc = 1) => ({
        getValue: () => (data[r - 1] || [])[c - 1],
        setValues: v => { v.forEach((row, i) => { data[r - 1 + i] = row.slice(); }); return { setFontWeight: () => {} }; },
        setFontWeight: () => {}
      }),
      setFrozenRows: () => {}
    };
    sheets[name] = sh; return sh;
  };
  mkSheet('Form Responses 1', [['Timestamp', 'Name', 'WhatsApp'], ['2026-12-01 10:00', 'Existing Person', '+8801700000000']]);
  const cache = new Map(), mails = [], props = { NOTIFY_EMAIL: opts.notify || '' };
  const ctx = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: n => sheets[n] || null, insertSheet: n => mkSheet(n) }), flush: () => {} },
    CacheService: { getScriptCache: () => ({ get: k => cache.has(k) ? cache.get(k) : null, put: (k, v) => cache.set(k, String(v)) }) },
    LockService: { getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ text: s, setMimeType() { return this; } }) },
    Utilities: { formatDate: (d, tz, f) => f === 'yyyyMMdd' ? '20261222' : '2026-12-22 15:00:00' },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] || null }) },
    MailApp: { sendEmail: m => mails.push(m) },
    JSON, Math, Date, String, Number, Object, Array, RegExp
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8'), ctx);
  const post = body => JSON.parse(ctx.doPost({ postData: { contents: typeof body === 'string' ? body : JSON.stringify(body) } }).text);
  return { ctx, sheets, cache, mails, props, post, HEADERS: ctx.HEADERS };
}
module.exports = { makeEnv };
