// Rule and calculation tests for the Readiness Hub. Run: node tests/readiness-rules.test.js
const assert = require('assert');
const R = require('../readiness-rules.js');
let pass = 0;
const test = (name, fn) => { fn(); pass++; console.log('ok -', name); };
const ans = over => Object.assign(R.blankAnswers(), over);
const keys = (r, due) => r.tasks.filter(t => !due || t.due === due).map(t => t.key);

test('catalogue has 31 entries: 5 personal, 13 academic, 13 financial, 5 additions', () => {
  assert.strictEqual(R.CATALOGUE.length, 31);
  const n = c => R.CATALOGUE.filter(x => x.cat === c).length;
  assert.deepStrictEqual([n('personal'), n('academic'), n('financial')], [5, 13, 13]);
  assert.deepStrictEqual(R.CATALOGUE.filter(x => x.add).map(x => x.id), ['A11', 'A12', 'A13', 'F12', 'F13']);
  assert.strictEqual(new Set(R.CATALOGUE.map(x => x.id)).size, 31);
});

test('journey 1: HSC graduate, self-funded, no gap, preparing for IELTS', () => {
  const a = ans({ dest: 'au', level: 'ug', school1: 'done', school2: 'done', ug: 'no', pg: 'no', gap: 'no', work: 'no', eng: 'preparing', src: { self: true }, selfIncome: 'none', selfFd: 'no', req: { none: true } });
  const r = R.buildTasks(a), k = keys(r);
  assert.ok(!k.some(x => /^F0[2-5]|F12|F13/.test(x)), 'no sponsor tasks');
  assert.ok(!k.some(x => /^A0[5-8]/.test(x)), 'no university degree tasks');
  assert.ok(k.includes('F01:student'));
  assert.strictEqual(r.tasks.find(t => t.id === 'A09').due, 'later');
  assert.ok(r.tasks.find(t => t.id === 'A09').progress, 'English shows preparation in progress');
  assert.ok(!k.includes('A10') && !k.includes('A11'));
});

test('journey 2: bachelor graduate, salaried father sponsoring; relationship evidence counted once', () => {
  const base = { dest: 'uk', level: 'pg', school1: 'done', school2: 'done', ug: 'done', pg: 'no', gap: 'no', work: 'no', eng: 'have', src: { sponsor: true }, sponsorCount: 1, sponsors: [{ rel: 'parent', income: 'salaried', fd: 'no' }], req: { none: true } };
  let r = R.buildTasks(ans(base)), k = keys(r);
  assert.ok(k.includes('F06:s1'), 'salary guidance');
  assert.ok(!k.includes('F07:s1'), 'trade licence hidden');
  assert.ok(k.includes('A05') && k.includes('A06'));
  const before = R.summarise(r.tasks, {}).applicable;
  r = R.buildTasks(ans(Object.assign({}, base, { links: { p03f12: true, a11a10: false } })));
  const f12 = r.tasks.find(t => t.key === 'F12:s1');
  assert.strictEqual(f12.dupOf, 'P03');
  assert.strictEqual(R.summarise(r.tasks, {}).applicable, before - 1, 'linked item counted once');
  const acts = R.nextActions(ans(base), R.buildTasks(ans(base)).tasks, {});
  assert.ok(acts.some(x => x.k === 'p03f12'), 'parent sponsor prompt appears');
});

test('journey 3: business sponsor with a fixed deposit, then self-funded without one', () => {
  const a = ans({ dest: 'ca', level: 'pg', school1: 'done', school2: 'done', ug: 'done', pg: 'no', gap: 'no', work: 'no', eng: 'have', src: { sponsor: true }, sponsors: [{ rel: 'parent', income: 'business', fd: 'yes' }, { rel: '', income: '', fd: '' }], req: { none: true } });
  let k = keys(R.buildTasks(a));
  assert.ok(k.includes('F07:s1') && k.includes('F11:s1'));
  assert.ok(!k.includes('F06:s1'));
  a.src = { self: true }; a.selfIncome = 'none'; a.selfFd = 'no';
  const r = R.buildTasks(a); k = keys(r);
  assert.ok(!k.some(x => /:s1$/.test(x)), 'sponsor tasks removed');
  assert.ok(!k.some(x => x.startsWith('F11')), 'deposit task removed');
  const st = { 'F07:s1': 'available', 'F11:s1': 'available' };
  const S = R.summarise(r.tasks, st);
  assert.strictEqual(S.counts.available, 0, 'obsolete statuses do not count');
});

test('journey 4: working applicant with a gap; SOP and references requested; A11 can cover A10', () => {
  const base = { dest: 'nz', level: 'pg', school1: 'done', school2: 'done', ug: 'done', pg: 'no', gap: 'yes', work: 'yes', eng: 'have', src: { self: true }, selfIncome: 'salaried', selfFd: 'no', req: { sop: true, ref: true } };
  let r = R.buildTasks(ans(base)), k = keys(r, 'now');
  for (const id of ['A10', 'A11', 'A12', 'A13', 'P05']) assert.ok(k.includes(id), id);
  assert.ok(k.includes('F06:student'), 'salaried self income');
  const n1 = R.summarise(r.tasks, {}).applicable;
  r = R.buildTasks(ans(Object.assign({}, base, { links: { p03f12: false, a11a10: true } })));
  assert.strictEqual(r.tasks.find(t => t.key === 'A10').dupOf, 'A11');
  assert.strictEqual(R.summarise(r.tasks, {}).applicable, n1 - 1);
});

test('journey 5: undecided student with skipped answers gets no score and no invented requirements', () => {
  const r = R.buildTasks(ans({ dest: 'undecided', school2: 'ongoing' }));
  const S = R.summarise(r.tasks, {});
  // only general identity items are due now; everything that depends on skipped answers waits for confirmation
  assert.deepStrictEqual(r.tasks.filter(t => t.due === 'now').map(t => t.id), ['P01', 'P02', 'P03']);
  assert.ok(S.lists.confirm.length >= 5);
  assert.strictEqual(r.tasks.find(t => t.id === 'A03').due, 'later', 'pending HSC is not missing');
  assert.ok(r.notes.some(n => n.k === 'fund') && r.notes.some(n => n.k === 'dest'));
  assert.ok(!r.tasks.some(t => /^F0[2-9]|F1/.test(t.id)));
  assert.strictEqual(R.sourceFor('undecided', R.BY_ID.P01), null, 'no link without a destination');
  const none = R.summarise([{ key: 'X', id: 'P04', due: 'later' }], {});
  assert.strictEqual(none.pct, null, 'zero applicable gives no percentage');
});

test('journey 6: two sponsors with different income sources keep separate tasks', () => {
  const r = R.buildTasks(ans({ dest: 'au', school1: 'done', school2: 'done', ug: 'done', pg: 'no', gap: 'no', work: 'no', eng: 'have', src: { sponsor: true }, sponsorCount: 2, sponsors: [{ rel: 'parent', income: 'salaried', fd: 'no' }, { rel: 'sibling', income: 'business', fd: 'yes' }], req: { none: true } }));
  const k = keys(r);
  assert.ok(k.includes('F06:s1') && !k.includes('F07:s1'));
  assert.ok(k.includes('F07:s2') && !k.includes('F06:s2'));
  assert.ok(k.includes('F02:s1') && k.includes('F02:s2'));
  assert.ok(k.includes('F11:s2') && !k.includes('F11:s1'));
  assert.strictEqual(new Set(k).size, k.length, 'keys are unique');
});

test('journey 7: 6 of 10 is 60%, with in-progress, missing and unanswered in the denominator', () => {
  const t = Array.from({ length: 10 }, (_, i) => ({ key: 'T' + i, id: 'P01', label: 'depends', due: 'now' }));
  const st = { T0: 'available', T1: 'available', T2: 'available', T3: 'available', T4: 'available', T5: 'available', T6: 'progress', T7: 'progress', T8: 'missing' };
  const S = R.summarise(t, st);
  assert.deepStrictEqual([S.applicable, S.pct, S.counts.available, S.counts.progress, S.counts.missing, S.counts.unanswered], [10, 60, 6, 2, 1, 1]);
  const all = R.summarise(t.slice(0, 2), { T0: 'available', T1: 'available' });
  assert.strictEqual(all.pct, 100);
  const withConfirm = R.summarise([...t.slice(0, 2), { key: 'C', id: 'A12', due: 'confirm' }], { T0: 'available', T1: 'available' });
  assert.strictEqual(withConfirm.pct, 100); assert.strictEqual(withConfirm.lists.confirm.length, 1, 'unresolved shown even at 100%');
});

test('Not Applicable on a usual item is flagged for confirmation, not silently cleared', () => {
  const S = R.summarise([{ key: 'P01', id: 'P01', label: 'usual', due: 'now' }, { key: 'P02', id: 'P02', label: 'depends', due: 'now' }], { P01: 'na', P02: 'na' });
  assert.strictEqual(S.applicable, 0); assert.strictEqual(S.pct, null);
  assert.strictEqual(S.lists.confirm[0].flaggedNa, true);
  assert.strictEqual(S.lists.na.length, 1);
});

test('ongoing degree: transcript now, certificate later', () => {
  const r = R.buildTasks(ans({ ug: 'ongoing' }));
  assert.strictEqual(r.tasks.find(t => t.id === 'A06').due, 'now');
  assert.strictEqual(r.tasks.find(t => t.id === 'A05').due, 'later');
});

test('exemption stays unconfirmed; gap alone does not add employment', () => {
  const r = R.buildTasks(ans({ eng: 'exempt', gap: 'yes', work: 'no' }));
  assert.strictEqual(r.tasks.find(t => t.id === 'A09').due, 'confirm');
  assert.ok(!r.tasks.some(t => t.id === 'A11'));
});

test('scholarship or loan funding asks to confirm provider instructions without forcing a sponsor', () => {
  const r = R.buildTasks(ans({ src: { scholarship: true, loan: true } }));
  assert.ok(r.notes.some(n => n.k === 'sch') && r.notes.some(n => n.k === 'loan'));
  assert.ok(!r.tasks.some(t => t.party === 's1'));
});

test('official links only for a chosen destination, with dates', () => {
  const s = R.sourceFor('uk', R.BY_ID.F01);
  assert.ok(s.url.startsWith('https://www.gov.uk/'));
  assert.strictEqual(s.checked, '2026-12-21');
});

console.log(`\n${pass} tests passed`);
