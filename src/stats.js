// كل الحسابات تُستخرج من سجل التسجيلات وقرارات المشرف، ولا يُخزَّن عدّاد جاهز
import { add, dayStart, ymdTZ, weekStartOf, weekLen, nextWeek, isSkip, weekLast } from './util.js';

export const LV = ['دون الأدنى', 'الأدنى', 'المتوسط', 'الكامل'];
export const EDIT_MIN = 30; // دقائق التعديل الحر بعد أول حفظ

export const DEFAULT_CONFIG = {
  title: 'تحدي الالتزام',
  weekStart: '2026-11-29', // أول أسبوع في التحدي، ومنه تُحسب الأسابيع التالية تلقائيًا
  bet: 10000, penMin: 5000, penLate: 2500, bonusMid: 15, bonusFull: 30,
  minWeeks: 10, deposit: 60000, payDays: 3, // قواعد التحدي كله
  zones: {}, // توقيت كل متسابق: { uid: 'Africa/Nouakchott' }
  starts: {}, // ساعة بداية يوم كل متسابق: { uid: 0 }، وافتراضها 6 صباحًا
  tasks: [
    { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 6, mid: 15, full: 30, per: 1, pts: 1 },
    { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 6, mid: 20, full: 40, per: 2, pts: 1 },
    { id: 'qi', name: 'القيام', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 2 },
    { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 },
  ],
};
export const WEEK_KEYS = ['title', 'bet', 'penMin', 'penLate', 'bonusMid', 'bonusFull', 'tasks', 'story', 'exam', 'rest', 'plan'];

// الخطة 5 (من أسبوع 6/12/2026): ست مهام يومية، وقصة تُحفظ مرة في الأسبوع
export const V5_FROM = '2026-12-06';
export const V5_TASKS = [
  { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 5, mid: 10, full: 20, per: 1, pts: 1 },
  { id: 'sb', name: 'الصلاة الإبراهيمية', unit: 'دقيقة', min: 5, mid: 15, full: 30, per: 1, pts: 1 },
  { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 },
  { id: 'qi', name: 'القيام', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 2 },
  { id: 'sp', name: 'الرياضة', unit: 'دقيقة', min: 3, mid: 6, full: 11, per: 1, pts: 2 },
  { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 5, mid: 15, full: 30, per: 1, pts: 1 },
];
export const V5 = { tasks: V5_TASKS, story: 100, exam: 0, plan: 5 };

// الخطة 6 (من السبت 19/12/2026): ثماني مهام يومية، وامتحان آخر الأسبوع، بلا قصة
export const V6_FROM = '2026-12-19';
export const V6_TASKS = [
  { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 5, mid: 10, full: 20, per: 1, pts: 1 },
  { id: 'sb', name: 'الصلاة الإبراهيمية', unit: 'دقيقة', min: 5, mid: 10, full: 20, per: 1, pts: 1 },
  { id: 'qi', name: 'القيام مع الحفظ', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 5 },
  { id: 'du', name: 'الدعاء', unit: 'دقيقة', min: 1, mid: 3, full: 5, per: 1, pts: 1 },
  { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 5, mid: 15, full: 30, per: 1, pts: 1 },
  { id: 'sp', name: 'الرياضة', unit: 'دقيقة', min: 3, mid: 8, full: 15, per: 1, pts: 1 },
  { id: 'or', name: 'ترتيب الغرفة', unit: 'دقيقة', min: 3, mid: 5, full: 10, per: 1, pts: 1 },
  { id: 'pl', name: 'التخطيط ومراجعة الأخطاء', unit: 'دقيقة', min: 5, mid: 8, full: 15, per: 1, pts: 1 },
];
export const V6 = { tasks: V6_TASKS, story: 0, exam: 100, plan: 6 };
// الخطة 7 (من 19/12 أيضًا): الخطة 6 مع قراءة البقرة بعد القيام
export const V7_TASKS = [...V6_TASKS.slice(0, 3), { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 }, ...V6_TASKS.slice(3)];
export const V7 = Object.assign({}, V6, { tasks: V7_TASKS, plan: 7 });
// الخطة 8 (من الثلاثاء 22/12/2026): أسبوع من الثلاثاء إلى الاثنين، وأذكار الصباح والمساء، والاثنين يوم راحة
export const V8_FROM = '2026-12-22';
const AZK = (id, name) => ({ id, name, unit: 'دقيقة', min: 3, mid: 5, full: 7, per: 1, pts: 1 });
export const V8_TASKS = [AZK('am', 'أذكار الصباح'), ...V7_TASKS.slice(0, 6), AZK('pm', 'أذكار المساء'), ...V7_TASKS.slice(6)];
export const V8 = Object.assign({}, V7, { tasks: V8_TASKS, plan: 8, rest: 1 });
// الخطة 9: التخطيط ومراجعة الأخطاء 10 دقائق فقط
export const V9 = Object.assign({}, V8, { plan: 9, tasks: V8_TASKS.map((t) => (t.id === 'pl' ? Object.assign({}, t, { min: 3, mid: 5, full: 10 }) : t)) });
export const PLANS = [[V5_FROM, V5], [V6_FROM, V6], [V6_FROM, V7], [V8_FROM, V8], [V8_FROM, V9]];

// يوم الراحة (آخر يوم في الأسبوع): يكفي فيه الحد الأدنى، ولا يُحسب ما زاد عليه ولا مكافأة
export const isRest = (c, d) => !!c.rest && d === weekLast(c.weekStart);
export const dayCfg = (c, d) => (isRest(c, d) ? Object.assign({}, c, { restDay: true, bonusMid: 0, bonusFull: 0, tasks: c.tasks.map((t) => Object.assign({}, t, { mid: t.min, full: t.min })) }) : c);

// الخسارة التلقائية (طلب المسامحة أو التعاطف): يقرّرها المشرف، فيفوز الآخر
export const rankPlayers = (ps) => ps.slice().sort((a, b) => (!!a.r.forfeit - !!b.r.forfeit) || b.r.total - a.r.total);
export const isTie = (s) => s.length > 1 && !!s[0].r.forfeit === !!s[1].r.forfeit && s[0].r.total === s[1].r.total;
export const hasWinner = (s) => s.length > 0 && !isTie(s) && (s[0].r.total > 0 || (s.length > 1 && !!s[1].r.forfeit && !s[0].r.forfeit));
// الخطة التي يجب أن يكون عليها الأسبوع، إن لم يكن عليها بعد (تُفرض حتى لو لم يفتح المشرف لوحته)
export const planFor = (ws) => { let p = null; for (const [d, o] of PLANS) if (ws >= d) p = o; return p; };
export const needsPlan = (ws, o) => { const p = planFor(ws); return p && (+((o || {}).plan) || 0) < p.plan ? p : null; };
export const needsV5 = (ws, o) => !!needsPlan(ws, o);

// تسجيل «حفظتُ القصة»: سجل مستقل لا يدخل في حساب الأيام
export const STORY_NOTE = '#story';
export const isStory = (e) => !!e && e.note === STORY_NOTE && !!e.v && +e.v.story === 1;
export const pick = (o) => Object.fromEntries(WEEK_KEYS.filter((k) => o && o[k] !== undefined).map((k) => [k, o[k]]));

export function withDefaults(cfg) {
  const c = Object.assign({}, DEFAULT_CONFIG, cfg || {});
  if (!Array.isArray(c.tasks) || !c.tasks.length) c.tasks = DEFAULT_CONFIG.tasks;
  if (!c.weekStart) c.weekStart = DEFAULT_CONFIG.weekStart;
  return c;
}

// إعدادات أسبوع معيّن: نسخته المحفوظة إن وُجدت، وإلا القالب الحالي
export function cfgForWeek(ws, template, weeks) {
  const t = withDefaults(template);
  const w = (weeks || {})[ws];
  const c = Object.assign({}, t, w ? pick(w) : {}, { weekStart: ws, anchor: t.weekStart, finalAt: (w && w.finalAt) || null });
  if (!Array.isArray(c.tasks) || !c.tasks.length) c.tasks = t.tasks;
  const np = needsPlan(ws, c);
  if (np) Object.assign(c, JSON.parse(JSON.stringify(np)));
  for (const [d, bet] of BET_FIXED) if (ws <= d && add(ws, 7) > d) c.bet = bet;
  return c;
}

// رهانات متفق عليها لأسابيع بعينها (التاريخ: أي يوم داخل الأسبوع)
export const BET_FIXED = [['2026-12-02', 30000], ['2026-12-22', 20000]];

export const currentWeek = (template, now = Date.now(), tz, h) => weekStartOf(ymdTZ(now, tz, h), withDefaults(template).weekStart);
export const weekDays = (c) => [...Array(weekLen(c.weekStart))].map((_, i) => add(c.weekStart, i)).filter((d) => !isSkip(d));
export const weekEnd = (ws) => dayStart(nextWeek(ws)); // الساعة 6 صباح اليوم التالي لآخر يوم، بتوقيت المشرف
// متى يستطيع كل متسابق قراءة سجلات الآخر (قواعد Firestore تفتحها بعد 7 أيام و14 ساعة بتوقيت UTC)
export const resultsAt = (ws) => Math.max(weekEnd(ws), Date.parse(ws + 'T14:00:00Z') + 7 * 864e5);
// المهلة: 24 ساعة بعد نهاية اليوم بتوقيت المتسابق، ومنها آخر يوم في الأسبوع
export const dayDeadline = (d, tz, h) => dayStart(add(d, 2), tz, h);

// أسابيع أُلغيت كليًا: لا نتائج لها ولا غرامات، ولا تظهر في أي مكان
export const VOID_WEEKS = ['2026-12-13', '2026-12-19'];

export function allWeeks(template, weeks, now = Date.now(), tz, h) {
  const t = withDefaults(template), cur = currentWeek(t, now, tz, h), out = [];
  for (let w = t.weekStart; w <= cur; w = nextWeek(w)) if (!VOID_WEEKS.includes(w)) out.push(cfgForWeek(w, t, weeks));
  return out;
}

export function score(v, c) {
  let pts = 0, l = 3;
  for (const t of c.tasks) {
    const x = Math.max(0, +((v || {})[t.id]) || 0);
    // أقصى ما يُحسب لكل مهمة هو حدها الكامل
    pts += Math.floor(Math.min(x, +t.full || x) / (+t.per || 1)) * (+t.pts || 0);
    l = Math.min(l, x >= +t.full ? 3 : x >= +t.mid ? 2 : x >= +t.min ? 1 : 0);
  }
  if (!c.tasks.length) l = 0;
  const bonus = l === 3 ? +c.bonusFull || 0 : l === 2 ? +c.bonusMid || 0 : 0;
  return { pts, bonus, total: pts + bonus, l };
}
const ZERO = { pts: 0, bonus: 0, total: 0, l: 0 };

// قيم غير معقولة تُعلَّم للمشرف
export const anomalies = (v, c) => c.tasks.filter((t) => (+((v || {})[t.id]) || 0) > Math.max(3 * (+t.full || 0), 1)).map((t) => t.name);

/*
  يوم واحد لمتسابق واحد (c.tz توقيته):
  - يُسجَّل اليوم خلال 24 ساعة بعد نهايته فقط. بعدها لا يُقبل أبدًا: نقاطه صفر، وعليه غرامة التأخر وغرامة الحد الأدنى.
  - أول حفظ يفتح 30 دقيقة للتعديل الحر، والمحتسب آخر حفظ داخلها.
  - بعدها تصحيح واحد فقط: إن نقصت نقاطه اعتُمد فورًا، وإن زادت عُلّقت الزيادة حتى يقرها المشرف.
  - قرار المشرف: approve أو reject للتصحيح المعلق، وset لأرقام يكتبها بنفسه في أي يوم.
*/
export function dayInfo(d, logs, decision, c0, now = Date.now()) {
  const c = dayCfg(c0, d);
  const tz = c.tz, dl = dayDeadline(d, tz, c.hour), today = ymdTZ(now, tz, c.hour);
  // بعد الاعتماد النهائي للأسبوع لا يُقبل أي تسجيل جديد، وبعد المهلة لا يُقبل حفظ جديد
  const list = (logs || []).filter((e) => !isStory(e) && !ignoredLog(e) && (!c.finalAt || e.ts <= c.finalAt)).sort((a, b) => a.ts - b.ts);
  const saves = list.filter((e) => (e.kind || 'log') === 'log' && e.ts <= dl);
  const first = saves[0];
  // إن أُضيفت مهمة بعد أول حفظ (مثل البقرة)، يبقى التعديل الحر مفتوحًا حتى المهلة
  const added = !!first && c.tasks.some((t) => !(t.id in (first.v || {})));
  const editUntil = first ? (added ? dl : Math.min(first.ts + EDIT_MIN * 60e3, dl)) : 0;
  const base = first ? saves.filter((e) => e.ts <= editUntil).pop() : null;
  const fix = first ? list.find((e) => e.kind === 'fix' && e.ts > first.ts) || null : null;
  const ignored = list.filter((e) => e !== fix && !(e.kind === 'log' && e.ts <= editUntil)).length;
  const logged = !!first;
  const late = !logged && now >= dl;
  const dec = decision || null;

  const baseS = base ? score(base.v, c) : ZERO;
  const fixS = fix ? score(fix.v, c) : null;
  let used = base ? base.v : null, counted = baseS, fixPending = 0, fixAuto = false;
  if (fix) {
    if (fixS.total <= baseS.total) { used = fix.v; counted = fixS; fixAuto = true; } else fixPending = fixS.total - baseS.total;
  }
  if (dec && dec.action === 'set') { used = dec.v || {}; counted = score(used, c); fixPending = 0; }
  else if (fixPending && dec) { if (dec.action === 'approve') { used = fix.v; counted = fixS; } fixPending = 0; }
  const set = !!(dec && dec.action === 'set'), has = logged || set;
  // تعديل المشرف يحسم اليوم: لا غرامة تأخر، وغرامة الأدنى فقط إن بقي دون الأدنى بعد تعديله
  const below = set ? counted.l === 0 : has ? d < today && counted.l === 0 : late;
  const fines = (below ? +c.penMin || 0 : 0) + (late && !set ? +c.penLate || 0 : 0);
  return {
    d, logged, late, first, base, fix, used, s: counted, counted: has, baseS, fixS, fixAuto, fixPending, latePending: 0,
    dec, deadline: dl, editUntil, editable: logged && now <= editUntil, canFix: logged && now > editUntil && !fix,
    closed: !logged && now >= dl, ignored, flags: used ? anomalies(used, c) : [], list, below, fines, pending: !logged && now < dl,
    pendingSync: list.some((e) => e.pending),
  };
}

export function groupBy(logs, key) {
  const o = {};
  for (const e of logs || []) (o[e[key]] ||= []).push(e);
  return o;
}

// ملخص أسبوع متسابق واحد
export function weekSummary(logs, decisions, c, now = Date.now()) {
  const today = ymdTZ(now, c.tz, c.hour), byDate = groupBy((logs || []).filter((e) => !isStory(e)), 'date');
  const rows = weekDays(c).filter((d) => d <= today).map((d) => dayInfo(d, byDate[d], (decisions || {})[d], c, now));
  const r = { week: c.weekStart, rows, total: 0, lv: [0, 0, 0, 0], fines: 0, lateN: 0, belowN: 0, logged: 0, latePending: 0, fixPending: 0, best: null, pendingN: 0 };
  for (const x of rows) {
    r.total += x.s.total;
    if (x.logged) { r.logged++; r.lv[x.s.l]++; if (!r.best || x.s.total > r.best.s.total) r.best = x; }
    r.fines += x.fines;
    if (x.late) r.lateN++;
    if (x.below) r.belowN++;
    r.latePending += x.latePending; r.fixPending += x.fixPending;
    if (x.latePending || x.fixPending) r.pendingN++;
  }
  r.ended = now >= weekEnd(c.weekStart);
  r.story = storyInfo(logs, decisions, c, now);
  if (r.story) r.total += r.story.pts;
  r.exam = examInfo(decisions, c);
  if (r.exam) r.total += r.exam.pts;
  r.forfeit = !!((decisions || {}).forfeit && decisions.forfeit.action === 'reject');
  return r;
}

/*
  قصة الأسبوع: يسجّل المتسابق حفظها في أي يوم قبل نهاية الأسبوع، ويقرّها المشرف.
  اعتماد المشرف +100، ورفضه −100، وإن انتهى الأسبوع ولم تُسجَّل فـ −100. ولا وسط بينهما.
*/
// امتحان آخر الأسبوع: يقرّه المشرف، والراسب يُخصم منه (لا شيء للناجح)
export function examInfo(decisions, c) {
  const P = +c.exam || 0;
  if (!P) return null;
  const dec = ((decisions || {}).exam) || null;
  const state = dec && dec.action === 'approve' ? 'passed' : dec && dec.action === 'reject' ? 'failed' : 'pending';
  return { P, dec, state, pts: state === 'failed' ? -P : 0 };
}

// حفظ خاطئ بأصفار ليوم السبت 19/12 عند نونو قبل فتح الأسبوع الجديد لها: يُتجاهل، فتسجّل يومها من جديد
// حفظ يُمسح بطلب المشرف: [اليوم، اسم المتسابق، يُتجاهل ما حُفظ قبل هذا الوقت]
export const IGNORED_LOGS = [
  ['2026-12-19', /نونو|nono/i, '2026-12-19T07:37:30Z'], // حفظ خاطئ بأصفار
  ['2026-12-28', /سيد|sidi/i, '2026-12-29T08:22:34Z'], // تجربة الاحتفال: الاثنين يعود كأنه لم يُسجَّل
];
export const ignoredLog = (e) => !!e && IGNORED_LOGS.some(([d, re, t]) => e.date === d && re.test(e.name || '') && (e.ts || Infinity) < Date.parse(t));

export function storyInfo(logs, decisions, c, now = Date.now()) {
  const P = +c.story || 0;
  if (!P) return null;
  const end = weekEnd(c.weekStart), lim = c.finalAt ? Math.min(end, c.finalAt) : end;
  const claim = (logs || []).filter((e) => isStory(e) && (e.ts || now) <= lim).sort((a, b) => (a.ts || now) - (b.ts || now))[0] || null;
  const dec = ((decisions || {}).story) || null;
  let state = 'none', pts = 0;
  if (dec && dec.action === 'approve') { state = 'approved'; pts = P; }
  else if (dec && dec.action === 'reject') { state = 'rejected'; pts = -P; }
  else if (claim) state = 'claimed';
  else if (now >= end) { state = 'missed'; pts = -P; }
  return { P, claim, dec, state, pts, open: now < lim };
}

// سلسلة الأيام المتتالية المحتسبة التي بلغ فيها الحد الأدنى
export function streak(logs, decisionsByWeek, template, weeks, now = Date.now(), tz, h) {
  const today = ymdTZ(now, tz, h), byDate = groupBy(logs, 'date'), t = withDefaults(template);
  const ok = (day) => {
    const ws = weekStartOf(day, t.weekStart), c = Object.assign(cfgForWeek(ws, t, weeks), { tz, hour: h });
    const x = dayInfo(day, byDate[day], ((decisionsByWeek || {})[ws] || {})[day], c, now);
    return x.logged && x.s.l >= 1;
  };
  let n = 0, d = today;
  if (!ok(d)) d = add(d, -1); // اليوم الجاري لم ينتهِ بعد
  for (let i = 0; i < 400 && d >= t.weekStart && (isSkip(d) || ok(d)); i++, d = add(d, -1)) if (!isSkip(d)) n++;
  return n;
}
