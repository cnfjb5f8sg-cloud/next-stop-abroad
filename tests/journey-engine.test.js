// Journey Planner engine and content tests. Run: node tests/journey-engine.test.js
const assert = require('assert');
global.window = {};
require('../planner-data.js');
const P = window.NSP;
const D = require('../journey-data.js');
const E = require('../journey-engine.js');
let pass = 0;
const test = (n, f) => { f(); pass++; console.log('ok -', n); };
const lead = Object.fromEntries(Object.entries(P.plan).map(([k, v]) => [k, v.visa]));
const today = new Date(2026, 11, 21);
const prof = o => Object.assign(E.blankProfile(), o);
const run = (o, extra = {}) => E.plan(Object.assign({ data: D, profile: prof(o), lead, K: P.K, today }, extra));
const ids = r => r.tasks.map(t => t.id);

test('content: 10 phases, unique ids, every task has a valid phase, window, text and source keys', () => {
  assert.strictEqual(D.PHASES.length, 10);
  const s = new Set(D.TASKS.map(t => t.id)); assert.strictEqual(s.size, D.TASKS.length);
  const ph = new Set(D.PHASES.map(p => p.id));
  for (const t of D.TASKS) {
    assert.ok(ph.has(t.phase), t.id);
    assert.strictEqual(t.win.length, 2, t.id);
    assert.ok(t.title || (t.k && P.K[t.k]), 'text for ' + t.id);
    for (const k of [...t.src, ...Object.values(t.srcBy || {}).flat()]) assert.ok(D.SOURCES[k], 'source ' + k + ' in ' + t.id);
    for (const d of t.deps) assert.ok(s.has(d), 'dep ' + d + ' in ' + t.id);
  }
  for (const [k, v] of Object.entries(D.SOURCES)) { assert.ok(/^https:\/\//.test(v.url), k); assert.ok(v.checked && v.review && v.org, k); }
});

test('content: no review date has passed for today', () => {
  for (const [k, v] of Object.entries(D.SOURCES)) assert.ok(new Date(v.review) >= today, 'review overdue: ' + k);
});

test('destination tasks only appear for their country', () => {
  const au = ids(run({ dest: 'au', intake: '2027-07' })), uk = ids(run({ dest: 'uk', intake: '2027-09' }));
  assert.ok(au.includes('au-coe') && au.includes('au-gs') && !au.includes('uk-cas') && !au.includes('ca-loa'));
  assert.ok(uk.includes('uk-cas') && uk.includes('uk-ihs') && !uk.includes('au-coe'));
  const ca = ids(run({ dest: 'ca', intake: '2027-09' })), nz = ids(run({ dest: 'nz', intake: '2027-07' }));
  assert.ok(ca.includes('ca-loa') && ca.includes('ca-pal') && ca.includes('ca-quebec'));
  assert.ok(nz.includes('nz-aip') && nz.includes('nz-insure'));
});

test('"where applicable" tasks start as Needs Confirmation, never as required', () => {
  const r = run({ dest: 'uk', intake: '2027-09' });
  assert.strictEqual(r.tasks.find(t => t.id === 'uk-tb').status, 'confirm');
  assert.strictEqual(run({ dest: 'ca', intake: '2027-09' }).tasks.find(t => t.id === 'ca-quebec').status, 'confirm');
  assert.strictEqual(run({ dest: 'au', intake: '2027-07' }).tasks.find(t => t.id === 'ar-tax').status, 'confirm');
  assert.strictEqual(run({ dest: 'uk', intake: '2027-09' }).tasks.find(t => t.id === 'ar-tax').status, 'todo');
});

test('English conditions: exemption, booked test and existing result', () => {
  const ex = ids(run({ dest: 'au', eng: 'exempt' }));
  assert.ok(ex.includes('e-exempt') && !ex.includes('e-book') && !ex.includes('e-result'));
  const have = ids(run({ dest: 'au', eng: 'have' }));
  assert.ok(!have.includes('e-book') && have.includes('e-result') && !have.includes('e-exempt'));
  const booked = run({ dest: 'au', eng: 'booked' });
  assert.strictEqual(booked.tasks.find(t => t.id === 'e-book').status, 'done');
  assert.strictEqual(booked.tasks.find(t => t.id === 'e-book').statusFrom, 'setup');
});

test('suggested dates come from the Intake Planner lead time and recalculate when the intake changes', () => {
  const a = run({ dest: 'au', intake: '2027-07' }), b = run({ dest: 'au', intake: '2028-02' });
  const lodge = r => r.tasks.find(t => t.id === 'v-lodge');
  assert.strictEqual(lodge(a).dueKind, 'suggested');
  const expect = new Date(2027, 6, 1).getTime() - (P.plan.au.visa - 1) * 7 * 864e5;
  assert.strictEqual(lodge(a).due.getTime(), expect);
  assert.ok(lodge(b).due > lodge(a).due);
  assert.strictEqual(run({ dest: 'au' }).tasks.find(t => t.id === 'v-lodge').due, null, 'no intake, no invented dates');
});

test('student dates and verified official deadlines are labelled separately', () => {
  const r = run({ dest: 'nz', intake: '2027-07', inst: 'yes' }, { dirRow: { in: '2027-07', deadline: '2027-05-01', start: '2027-07-12' }, dates: { 'pd-flight': '2027-06-20' } });
  assert.strictEqual(r.intakeKind, 'official'); assert.strictEqual(r.intakeIso, '2027-07-12');
  const ap = r.tasks.find(t => t.id === 'a-apply'); assert.strictEqual(ap.dueKind, 'official'); assert.strictEqual(ap.dueIso, '2027-05-01');
  const fl = r.tasks.find(t => t.id === 'pd-flight'); assert.strictEqual(fl.dueKind, 'student'); assert.strictEqual(fl.dueIso, '2027-06-20');
  assert.ok(!ids(r).includes('c-research'), 'institution chosen: research task hidden');
});

test('progress counts completed applicable tasks only; Not Applicable leaves the count', () => {
  const base = run({ dest: 'au', intake: '2027-07' });
  const n = base.progress.total;
  const r = run({ dest: 'au', intake: '2027-07' }, { statuses: { 'd-goal': 'done', 'd-compare': 'done', 'c-accred': 'na' } });
  assert.strictEqual(r.progress.done, 2); assert.strictEqual(r.progress.total, n - 1);
  assert.strictEqual(r.progress.pct, Math.round(200 / (n - 1)));
  const uk = run({ dest: 'uk' }, { statuses: { 'uk-cas': 'done' } });
  assert.strictEqual(run({ dest: 'au' }, { statuses: { 'uk-cas': 'done' } }).progress.done, 0, 'other country statuses never count');
  assert.strictEqual(uk.progress.done, 1);
});

test('overdue, dependencies and next action', () => {
  const r = run({ dest: 'au', intake: '2027-02' });
  assert.ok(r.overdue.length > 0, 'a February 2027 intake seen in December 2026 has overdue suggested tasks');
  assert.ok(r.next[0].overdue, 'overdue first');
  const app = r.tasks.find(t => t.id === 'a-apply');
  assert.ok(app.blockedBy.includes('a-final') && app.blockedBy.includes('doc-readiness'));
  assert.ok(!r.next.some(t => t.blockedBy.length), 'next actions are not waiting on other tasks');
  const r2 = run({ dest: 'au', intake: '2027-02' }, { statuses: { 'a-final': 'done', 'doc-readiness': 'done' } });
  assert.deepStrictEqual(r2.tasks.find(t => t.id === 'a-apply').blockedBy, []);
});

test('parallel work: blocked tasks can still be marked done', () => {
  const r = run({ dest: 'au', intake: '2027-07' }, { statuses: { 'a-apply': 'done' } });
  assert.strictEqual(r.tasks.find(t => t.id === 'a-apply').status, 'done');
});

test('current phase is the first open phase from the stage the student gave', () => {
  const r = run({ dest: 'uk', intake: '2027-09', stage: 'offer' });
  assert.strictEqual(r.current.id, 'enrol'); assert.strictEqual(r.stagePhase, 6);
  assert.strictEqual(run({ dest: 'uk', intake: '2027-09' }).current.id, 'discover');
  assert.strictEqual(r.tasks.find(t => t.id === 'a-offer').statusFrom, 'setup');
});

test('phases the student is past are never shown as overdue and do not lead the next action', () => {
  const r = run({ dest: 'au', intake: '2027-08', stage: 'choosing' });
  assert.ok(!r.tasks.some(t => t.phaseIdx === 0 && t.overdue));
  assert.ok(r.next[0].phaseIdx >= 1);
});

test('no destination: general tasks only, no country tasks', () => {
  const r = run({});
  assert.ok(!r.tasks.some(t => t.dest.length === 1));
});

console.log(`\n${pass} tests passed`);
