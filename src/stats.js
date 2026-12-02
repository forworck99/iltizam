// كل الحسابات تُستخرج من سجل التسجيلات وقرارات المشرف، ولا يُخزَّن عدّاد جاهز
import { add, dayStart, ymdTZ, weekStartOf } from './util.js';

export const LV = ['دون الأدنى', 'الأدنى', 'المتوسط', 'الكامل'];
export const EDIT_MIN = 30; // دقائق التعديل الحر بعد أول حفظ

export const DEFAULT_CONFIG = {
  title: 'تحدي الالتزام',
  weekStart: '2026-11-29', // أول أسبوع في التحدي، ومنه تُحسب الأسابيع التالية تلقائيًا
  bet: 10000, penMin: 5000, penLate: 2500, bonusMid: 15, bonusFull: 30,
  minWeeks: 10, deposit: 60000, payDays: 3, // قواعد التحدي كله
  zones: {}, // توقيت كل متسابق: { uid: 'Africa/Nouakchott' }
  tasks: [
    { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 6, mid: 15, full: 30, per: 1, pts: 1 },
    { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 6, mid: 20, full: 40, per: 2, pts: 1 },
    { id: 'qi', name: 'القيام', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 2 },
    { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 },
  ],
};
export const WEEK_KEYS = ['title', 'bet', 'penMin', 'penLate', 'bonusMid', 'bonusFull', 'tasks'];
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
  for (const [d, bet] of BET_FIXED) if (ws <= d && add(ws, 7) > d) c.bet = bet;
  return c;
}

// رهانات متفق عليها لأسابيع بعينها (التاريخ: أي يوم داخل الأسبوع)
export const BET_FIXED = [['2026-12-02', 30000]];

export const currentWeek = (template, now = Date.now(), tz) => weekStartOf(ymdTZ(now, tz), withDefaults(template).weekStart);
export const weekDays = (c) => [...Array(7)].map((_, i) => add(c.weekStart, i));
export const weekEnd = (ws) => dayStart(add(ws, 7)); // الساعة 6 صباح اليوم الثامن بتوقيت المشرف
// المهلة: 24 ساعة بعد نهاية اليوم بتوقيت المتسابق، ومنها آخر يوم في الأسبوع
export const dayDeadline = (d, tz) => dayStart(add(d, 2), tz);

export function allWeeks(template, weeks, now = Date.now(), tz) {
  const t = withDefaults(template), cur = currentWeek(t, now, tz), out = [];
  for (let w = t.weekStart; w <= cur; w = add(w, 7)) out.push(cfgForWeek(w, t, weeks));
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
export function dayInfo(d, logs, decision, c, now = Date.now()) {
  const tz = c.tz, dl = dayDeadline(d, tz), today = ymdTZ(now, tz);
  // بعد الاعتماد النهائي للأسبوع لا يُقبل أي تسجيل جديد، وبعد المهلة لا يُقبل حفظ جديد
  const list = (logs || []).filter((e) => !c.finalAt || e.ts <= c.finalAt).sort((a, b) => a.ts - b.ts);
  const saves = list.filter((e) => (e.kind || 'log') === 'log' && e.ts <= dl);
  const first = saves[0];
  const editUntil = first ? Math.min(first.ts + EDIT_MIN * 60e3, dl) : 0;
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
  const has = logged || (dec && dec.action === 'set');
  const below = has ? d < today && counted.l === 0 : late;
  const fines = (below ? +c.penMin || 0 : 0) + (late ? +c.penLate || 0 : 0);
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
  const today = ymdTZ(now, c.tz), byDate = groupBy(logs, 'date');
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
  return r;
}

// سلسلة الأيام المتتالية المحتسبة التي بلغ فيها الحد الأدنى
export function streak(logs, decisionsByWeek, template, weeks, now = Date.now(), tz) {
  const today = ymdTZ(now, tz), byDate = groupBy(logs, 'date'), t = withDefaults(template);
  const ok = (day) => {
    const ws = weekStartOf(day, t.weekStart), c = Object.assign(cfgForWeek(ws, t, weeks), { tz });
    const x = dayInfo(day, byDate[day], ((decisionsByWeek || {})[ws] || {})[day], c, now);
    return x.logged && x.s.l >= 1;
  };
  let n = 0, d = today;
  if (!ok(d)) d = add(d, -1); // اليوم الجاري لم ينتهِ بعد
  for (let i = 0; i < 400 && d >= t.weekStart && ok(d); i++, d = add(d, -1)) n++;
  return n;
}
