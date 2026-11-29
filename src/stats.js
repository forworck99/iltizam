// كل الحسابات تُستخرج من سجل الأحداث، ولا يُخزَّن عدّاد جاهز
import { add, deadline, ymdTZ, weekStartOf } from './util.js';

export const LV = ['دون الأدنى', 'الأدنى', 'المتوسط', 'الكامل'];

export const DEFAULT_CONFIG = {
  title: 'تحدي الالتزام',
  weekStart: '2026-11-29', // أول أسبوع في التحدي، ومنه تُحسب الأسابيع التالية تلقائيًا
  bet: 30, penMin: 5000, penLate: 2500, bonusMid: 15, bonusFull: 30, autoPublish: false,
  tasks: [
    { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 6, mid: 15, full: 30, per: 1, pts: 1 },
    { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 6, mid: 20, full: 40, per: 2, pts: 1 },
    { id: 'qi', name: 'القيام', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 2 },
    { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 },
  ],
};
// ما يُحفظ لكل أسبوع
export const WEEK_KEYS = ['title', 'bet', 'penMin', 'penLate', 'bonusMid', 'bonusFull', 'tasks'];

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
  const c = Object.assign({}, t, w ? pick(w) : {}, { weekStart: ws, anchor: t.weekStart });
  if (!Array.isArray(c.tasks) || !c.tasks.length) c.tasks = t.tasks;
  return c;
}
export const pick = (o) => Object.fromEntries(WEEK_KEYS.filter((k) => o && o[k] !== undefined).map((k) => [k, o[k]]));

// الأسبوع الحالي، والسابق، والتالي
export function currentWeek(template, now = Date.now()) {
  const a = withDefaults(template).weekStart;
  return weekStartOf(ymdTZ(now), a);
}

export const weekDays = (c) => [...Array(7)].map((_, i) => add(c.weekStart, i));

export function score(v, c) {
  let pts = 0, l = 3;
  for (const t of c.tasks) {
    const x = Math.max(0, +((v || {})[t.id]) || 0);
    pts += Math.floor(x / (+t.per || 1)) * (+t.pts || 0);
    l = Math.min(l, x >= +t.full ? 3 : x >= +t.mid ? 2 : x >= +t.min ? 1 : 0);
  }
  if (!c.tasks.length) l = 0;
  const bonus = l === 3 ? +c.bonusFull || 0 : l === 2 ? +c.bonusMid || 0 : 0;
  return { pts, bonus, total: pts + bonus, l };
}

// قيم غير معقولة تُعلَّم للمشرف
export const anomalies = (v, c) => c.tasks.filter((t) => (+((v || {})[t.id]) || 0) > Math.max(3 * (+t.full || 0), 1)).map((t) => t.name);

// يوم واحد من أحداثه. التعديل بعد المهلة لا يُحتسب إذا سُجِّل اليوم في وقته
export function dayInfo(d, evs, excused, c, now = Date.now(), today = ymdTZ(now)) {
  const dl = deadline(d);
  const list = (evs || []).slice().sort((a, b) => a.ts - b.ts);
  const onTime = list.filter((e) => e.ts <= dl);
  const used = onTime.length ? onTime[onTime.length - 1] : list[list.length - 1];
  const logged = !!used;
  const s = used ? score(used.v, c) : { pts: 0, bonus: 0, total: 0, l: 0 };
  const edits = Math.max(0, list.length - 1);
  const ignored = onTime.length ? list.length - onTime.length : 0;
  const flags = used ? anomalies(used.v, c) : [];
  const pendingSync = list.some((e) => e.pending);
  const base = { d, s, logged, used, list, edits, ignored, flags, pendingSync };
  if (excused) return Object.assign(base, { ex: true, late: false, below: false, fines: 0, pending: false });
  const passed = now >= dl;
  const late = logged ? !onTime.length : passed;
  const below = d < today && s.l === 0 && (logged || passed);
  const fines = (below ? +c.penMin || 0 : 0) + (late ? +c.penLate || 0 : 0);
  return Object.assign(base, { ex: false, late, below, fines, pending: !logged && !passed });
}

export function groupByDate(events) {
  const byDate = {};
  for (const e of events || []) (byDate[e.date] ||= []).push(e);
  return byDate;
}

export function weekSummary(events, excuses, c, now = Date.now()) {
  const today = ymdTZ(now);
  const byDate = groupByDate(events);
  const rows = weekDays(c).filter((d) => d <= today).map((d) => dayInfo(d, byDate[d], (excuses || {})[d], c, now, today));
  const r = { week: c.weekStart, rows, total: 0, lv: [0, 0, 0, 0], fines: 0, lateN: 0, belowN: 0, logged: 0, best: null };
  for (const x of rows) {
    r.total += x.s.total;
    if (x.logged) { r.lv[x.s.l]++; r.logged++; if (!r.best || x.s.total > r.best.s.total) r.best = x; }
    r.fines += x.fines;
    if (x.late) r.lateN++;
    if (x.below) r.belowN++;
  }
  r.done = add(c.weekStart, 6) < today;
  return r;
}

// كل الأسابيع من أول أسبوع إلى الحالي، كلٌّ بإعداداته
export function allWeeks(template, weeks, now = Date.now()) {
  const t = withDefaults(template), cur = currentWeek(t, now), out = [];
  for (let w = t.weekStart; w <= cur; w = add(w, 7)) out.push(cfgForWeek(w, t, weeks));
  return out;
}

// سلسلة الأيام المتتالية التي بلغ فيها الحد الأدنى (أيام العذر لا تقطعها)
export function streak(events, excuses, template, weeks, now = Date.now()) {
  const today = ymdTZ(now), byDate = groupByDate(events), t = withDefaults(template);
  let n = 0, d = today;
  const ok = (day) => {
    const c = cfgForWeek(weekStartOf(day, t.weekStart), t, weeks);
    const x = dayInfo(day, byDate[day], (excuses || {})[day], c, now, today);
    return x.ex ? 'skip' : x.logged && x.s.l >= 1;
  };
  if (ok(d) !== true) d = add(d, -1); // اليوم الجاري لم ينتهِ بعد
  for (let i = 0; i < 400 && d >= t.weekStart; i++, d = add(d, -1)) {
    const r = ok(d);
    if (r === 'skip') continue;
    if (!r) break;
    n++;
  }
  return n;
}
