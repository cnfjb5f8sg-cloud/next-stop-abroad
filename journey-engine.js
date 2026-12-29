// Student Journey Planner engine: pure functions, no page code, so it can be tested in Node
// (node tests/journey-engine.test.js). It never invents official dates: suggested windows come from
// journey-data.js, student dates from the student, official deadlines only from verified directory rows.
(function (out) {
const DAY = 864e5;
const STATUSES = ['todo', 'doing', 'done', 'na', 'confirm'];
const STAGES = { exploring: 0, choosing: 1, preparing: 2, applying: 5, offer: 6, visa: 7, departing: 8, arrived: 9 };

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
// 'V+44' -> V + 44 weeks; 'V' -> V; '-2' -> -2 (weeks after the intake starts)
function weeks(expr, V) {
  const s = String(expr).trim();
  if (s[0] === 'V') return V + (s.length > 1 ? Number(s.slice(1)) : 0);
  return Number(s);
}

const CONDS = {
  'inst-open': p => p.inst !== 'yes',
  'eng-needs-test': p => !['have', 'exempt'].includes(p.eng),
  'eng-not-exempt': p => p.eng !== 'exempt',
  'eng-exempt': p => p.eng === 'exempt'
};

// What the student told us in setup becomes a starting status, labelled as their own answer.
function setupStatus(t, p) {
  const late = ['offer', 'visa', 'departing', 'arrived'];
  switch (t.id) {
    case 'e-plan': return p.eng === 'preparing' ? 'doing' : p.eng === 'booked' ? 'done' : null;
    case 'e-book': return p.eng === 'booked' ? 'done' : null;
    case 'e-result': return p.eng === 'have' ? 'doing' : null;
    case 'f-who': return ['partial', 'ready'].includes(p.fin) ? 'done' : null;
    case 'f-evidence': return p.fin === 'partial' ? 'doing' : p.fin === 'ready' ? 'done' : null;
    case 'a-final': return p.inst === 'yes' ? 'doing' : null;
    case 'a-apply': return p.stage === 'applying' ? 'doing' : late.includes(p.stage) ? 'done' : null;
    case 'a-offer': return late.includes(p.stage) ? 'done' : null;
    case 'v-lodge': return ['visa', 'departing', 'arrived'].includes(p.stage) ? 'done' : null;
    case 'v-decision': return ['departing', 'arrived'].includes(p.stage) ? 'done' : null;
  }
  return null;
}

function plan(opts) {
  const { data, profile: p, statuses = {}, dates = {}, today = new Date(), lead = {}, K = {}, dirRow = null } = opts;
  const dest = data.DESTS[p.dest] ? p.dest : null;
  const V = dest && lead[dest] ? lead[dest] : 12;
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // The intake date: the verified start date of the chosen institution's intake, else the 1st of the target month.
  let intake = null, intakeKind = null;
  if (dirRow && dirRow.start) { intake = fromIso(dirRow.start); intakeKind = 'official'; }
  else if (/^\d{4}-\d{2}$/.test(p.intake || '')) { intake = fromIso(p.intake + '-01'); intakeKind = 'month'; }

  const phaseIdx = Object.fromEntries(data.PHASES.map((ph, i) => [ph.id, i]));
  const all = data.TASKS.filter(t => t.status === 'published').map((t, order) => {
    const k = t.k && K[t.k];
    const text = {
      title: t.title || (k && k.n) || [t.id, t.id],
      what: t.what || (k && k.w) || null,
      why: t.why || (k && k.y) || null,
      when: (k && k.s) || null
    };
    const forDest = dest ? t.dest.includes(dest) : t.dest.length > 1;
    const condOk = !t.cond || (CONDS[t.cond] ? CONDS[t.cond](p) : true);
    const needsConfirm = t.confirm || (t.confirmBy && dest && t.confirmBy.includes(dest));
    const fromSetup = setupStatus(t, p);
    const status = statuses[t.id] || fromSetup || (needsConfirm ? 'confirm' : 'todo');
    const src = (t.srcBy && dest && t.srcBy[dest]) || t.src || [];
    let start = null, due = null, dueKind = null, official = null, sugDue = null;
    if (intake) {
      start = new Date(intake.getTime() - weeks(t.win[0], V) * 7 * DAY);
      due = sugDue = new Date(intake.getTime() - weeks(t.win[1], V) * 7 * DAY);
      dueKind = 'suggested';
      if (t.deadline && dirRow && dirRow.deadline) { official = fromIso(dirRow.deadline); due = official; dueKind = 'official'; }
    }
    if (dates[t.id]) { due = fromIso(dates[t.id]); dueKind = 'student'; }
    return Object.assign({}, t, text, { order, phaseIdx: phaseIdx[t.phase], applicable: forDest && condOk, status, statusFrom: statuses[t.id] ? 'student' : fromSetup ? 'setup' : 'default', srcKeys: src, start, due, sugDue, dueKind, official });
  });

  const live = all.filter(t => t.applicable);

  // Planning mode. The suggested windows assume a full runway (up to V+44 weeks). A student who starts later
  // is not "53 tasks overdue": the remaining suggested dates are squeezed into the time actually left.
  const LATE_STAGES = { offer: 'offer', visa: 'visa', departing: 'departing', arrived: 'arrived' };
  const weeksLeft0 = intake ? Math.ceil((intake - t0) / (7 * DAY)) : null;
  const starts = live.filter(t => t.start && t.sugDue && t.sugDue <= intake).map(t => t.start.getTime());
  const planStart = starts.length ? new Date(Math.min(...starts)) : null;
  let mode = 'standard';
  if (LATE_STAGES[p.stage]) mode = LATE_STAGES[p.stage];
  else if (intake && weeksLeft0 <= 0) mode = 'passed';
  else if (intake && planStart && t0 > planStart) mode = weeksLeft0 < V ? 'late' : 'accelerated';
  if (intake && planStart && t0 > planStart && weeksLeft0 > 0) {
    const span = intake - planStart, left = intake - t0;
    for (const t of live) {
      if (t.dueKind !== 'suggested' || !t.sugDue || t.sugDue > intake) continue; // after-arrival tasks keep their dates
      const f = Math.min(1, Math.max(0, (t.sugDue - planStart) / span));
      const nd = new Date(t0.getTime() + Math.round(f * left / DAY) * DAY);
      if (nd.getTime() !== t.due.getTime()) { t.due = nd; t.dueKind = 'compressed'; }
    }
  }
  const hidden = dest ? all.filter(t => !t.applicable && t.dest.includes(dest)) : [];
  const byId = Object.fromEntries(live.map(t => [t.id, t]));
  const closed = s => s === 'done' || s === 'na';
  for (const t of live) {
    t.blockedBy = t.deps.filter(d => byId[d] && !closed(byId[d].status));
    // Phases the student says they are past are not "late": they are offered for a quick review instead.
    t.earlier = STAGES[p.stage] != null && t.phaseIdx < STAGES[p.stage];
    // Late means a real date has passed: an official deadline, a date the student set, or a suggested date in a normal plan.
    t.overdue = !!(t.due && !closed(t.status) && t.due < t0 && !t.earlier && (t.dueKind !== 'suggested' || mode === 'standard') && mode !== 'passed');
    t.closedDeadline = !!(t.dueKind === 'official' && t.due < t0 && !closed(t.status));
    t.upcoming = !!(t.due && !closed(t.status) && t.due >= t0 && t.due - t0 <= 42 * DAY);
    t.dueIso = t.due ? iso(t.due) : null;
    t.startIso = t.start ? iso(t.start) : null;
  }
  // Progress: completed applicable tasks only; Not Applicable leaves the count, Needs Confirmation stays in it.
  const counted = live.filter(t => t.status !== 'na');
  const done = counted.filter(t => t.status === 'done').length;
  const progress = { done, total: counted.length, pct: counted.length ? Math.round(100 * done / counted.length) : null };
  const phases = data.PHASES.map((ph, i) => {
    const ts = live.filter(t => t.phaseIdx === i), c = ts.filter(t => t.status !== 'na');
    const d = c.filter(t => t.status === 'done').length;
    return Object.assign({}, ph, { idx: i, total: c.length, done: d, pct: c.length ? Math.round(100 * d / c.length) : null, overdue: ts.filter(t => t.overdue).length });
  });
  const sp = STAGES[p.stage];
  const openPh = ph => ph.total && ph.done < ph.total;
  const cur = phases.find(ph => openPh(ph) && (sp == null || ph.idx >= sp)) || phases.find(openPh) || null;
  for (const ph of phases) ph.state = !ph.total ? 'empty' : ph.done === ph.total ? 'done' : ph === cur ? 'current' : 'todo';

  // Next actions: open, not waiting on another task; overdue first, then the earliest date, then journey order.
  const open = live.filter(t => !closed(t.status));
  const ready = open.filter(t => !t.blockedBy.length);
  const rank = (a, b) => (a.earlier - b.earlier) || (b.overdue - a.overdue) || ((a.status === 'doing' ? 0 : 1) - (b.status === 'doing' ? 0 : 1)) || ((a.due ? a.due.getTime() : Infinity) - (b.due ? b.due.getTime() : Infinity)) || (a.phaseIdx - b.phaseIdx) || (a.order - b.order);
  const next = (ready.length ? ready : open).slice().sort(rank).slice(0, 3);
  const deadlines = open.filter(t => t.due && t.due >= t0).sort((a, b) => a.due - b.due).slice(0, 5);
  const weeksLeft = weeksLeft0;
  // Focus lists for a short runway: what needs attention today, this week, later, and what needs confirming.
  const actionable = open.filter(t => !t.earlier && t.status !== 'confirm');
  const byDate = (a, b) => (a.due ? a.due.getTime() : Infinity) - (b.due ? b.due.getTime() : Infinity) || a.phaseIdx - b.phaseIdx || a.order - b.order;
  const todayL = mode === 'passed' ? [] : actionable.filter(t => t.overdue || (t.due && t.due <= t0)).sort(byDate);
  const weekL = actionable.filter(t => !todayL.includes(t) && t.due && t.due - t0 <= 7 * DAY).sort(byDate);
  const laterL = actionable.filter(t => !todayL.includes(t) && !weekL.includes(t)).sort(byDate);
  const focus = { today: todayL, week: weekL, later: laterL, confirm: open.filter(t => t.status === 'confirm' && !t.earlier), earlier: open.filter(t => t.earlier) };
  // Is the remaining time realistic? Before the visa stage, fewer weeks than the visa lead time is very tight.
  const preVisa = STAGES[p.stage] == null || STAGES[p.stage] < STAGES.visa;
  const unrealistic = !!(intake && preVisa && (mode === 'passed' || weeksLeft < V));
  // A later month worth looking at: at least the visa lead time plus 20 weeks away. Not an official intake date.
  const alt = unrealistic ? (() => { const d = new Date(t0.getTime() + (V + 20) * 7 * DAY); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; })() : null;
  return { dest, V, intake, intakeIso: intake ? iso(intake) : null, intakeKind, weeksLeft, mode, unrealistic, altFrom: alt, focus, tasks: live, hidden, phases, current: cur, stagePhase: STAGES[p.stage] ?? null, progress, next, deadlines, overdue: open.filter(t => t.overdue), closedDeadlines: open.filter(t => t.closedDeadline) };
}

function blankProfile() {
  return { dest: '', level: '', subject: '', intake: '', qual: '', eng: '', fin: '', stage: '', inst: '', instName: '' };
}

const api = { plan, blankProfile, weeks, iso, fromIso, STATUSES, STAGES, CONDS };
Object.assign(out, api);
})(typeof module !== 'undefined' && module.exports ? module.exports : (window.NSJE = {}));
