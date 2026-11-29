// كل الحسابات تُستخرج من سجل التسجيلات وقرارات المشرف، ولا يُخزَّن عدّاد جاهز
import { add, dayStart, ymdTZ, weekStartOf } from './util.js';

export const LV = ['دون الأدنى', 'الأدنى', 'المتوسط', 'الكامل'];
export const EDIT_MIN = 30; // دقائق التعديل الحر بعد أول حفظ

export const DEFAULT_CONFIG = {
  title: 'تحدي الالتزام',
  weekStart: '2026-11-29', // أول أسبوع في التحدي، ومنه تُحسب الأسابيع التالية تلقائيًا
  bet: 10000, penMin: 5000, penLate: 2500, bonusMid: 15, bonusFull: 30,
  minWeeks: 10, deposit: 60000, payDays: 3, // قواعد التحدي كله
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
  return c;
}

export const currentWeek = (template, now = Date.now()) => weekStartOf(ymdTZ(now), withDefaults(template).weekStart);
export const weekDays = (c) => [...Array(7)].map((_, i) => add(c.weekStart, i));
export const weekEnd = (ws) => dayStart(add(ws, 7)); // الساعة 6 صباح اليوم الثامن
// المهلة: 24 ساعة بعد نهاية اليوم، وآخر يوم في الأسبوع ينتهي مع نهاية الأسبوع
export const dayDeadline = (d, ws) => (add(ws, 6) === d ? weekEnd(ws) : dayStart(add(d, 2)));

export function allWeeks(template, weeks, now = Date.now()) {
  const t = withDefaults(template), cur = currentWeek(t, now), out = [];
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
  يوم واحد لمتسابق واحد:
  - أول حفظ يفتح 30 دقيقة للتعديل الحر، والمحتسب آخر حفظ داخلها، وما بعدها لا يُحتسب.
  - بعدها تصحيح واحد فقط: إن نقصت نقاطه اعتُمد فورًا، وإن زادت عُلّقت الزيادة.
  - التسجيل بعد المهلة: كل نقاطه معلقة، وعليه غرامة التأخر.
  - قرار المشرف: approve (اعتماد المعلق)، reject (رفضه)، set (أرقام يكتبها المشرف).
  - اعتماد المتأخر يُسقط غرامة الحد الأدنى إن بلغها، ولا يُسقط غرامة التأخر.
*/
export function dayInfo(d, logs, decision, c, now = Date.now()) {
  const ws = c.weekStart, dl = dayDeadline(d, ws), today = ymdTZ(now);
  // بعد الاعتماد النهائي للأسبوع لا يُقبل أي تسجيل جديد
  const list = (logs || []).filter((e) => !c.finalAt || e.ts <= c.finalAt).sort((a, b) => a.ts - b.ts);
  const saves = list.filter((e) => (e.kind || 'log') === 'log');
  const first = saves[0];
  const editUntil = first ? first.ts + EDIT_MIN * 60e3 : 0;
  const base = first ? saves.filter((e) => e.ts <= editUntil).pop() : null;
  const fix = first ? list.find((e) => e.kind === 'fix' && e.ts > editUntil) || null : null;
  const ignored = list.filter((e) => e.ts > editUntil && e !== fix).length;
  const logged = !!first;
  const late = logged ? first.ts > dl : now >= dl;
  const dec = decision || null;

  const baseS = base ? score(base.v, c) : ZERO;
  const fixS = fix ? score(fix.v, c) : null;
  let used = base ? base.v : null, s = baseS, fixPending = 0, latePending = 0, fixAuto = false;
  if (fix) {
    if (fixS.total <= baseS.total) { used = fix.v; s = fixS; fixAuto = true; } else fixPending = fixS.total - baseS.total;
  }
  let counted = s, ok = logged;
  if (dec && dec.action === 'set') {
    used = dec.v || {}; counted = score(used, c); fixPending = 0; ok = true;
  } else if (late && logged) {
    if (!dec) { latePending = fixPending ? fixS.total : s.total; fixPending = 0; counted = ZERO; ok = false; }
    else if (dec.action === 'approve') { if (fixPending) { used = fix.v; counted = fixS; fixPending = 0; } }
    else { counted = ZERO; used = null; fixPending = 0; ok = false; }
  } else if (fixPending && dec) {
    if (dec.action === 'approve') { used = fix.v; counted = fixS; }
    fixPending = 0;
  }
  // اليوم الذي لا يُسجَّل عليه غرامة التأخر فقط. والمتأخر يُحاسَب على الحد الأدنى بأرقامه
  const rejected = !!(dec && dec.action === 'reject' && late && logged);
  const lvl = ok ? counted.l : (late && logged && !dec ? s.l : 0);
  const has = logged || (dec && dec.action === 'set');
  const below = d < today && has && (rejected || lvl === 0);
  const fines = (below ? +c.penMin || 0 : 0) + (late ? +c.penLate || 0 : 0);
  return {
    d, logged, late, first, base, fix, used, s: counted, counted: ok, baseS, fixS, fixAuto, fixPending, latePending,
    dec, deadline: dl, editUntil, editable: logged && now <= editUntil, canFix: logged && now > editUntil && !fix,
    ignored, flags: used ? anomalies(used, c) : [], list, below, fines, pending: !logged && now < dl,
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
  const today = ymdTZ(now), byDate = groupBy(logs, 'date');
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
export function streak(logs, decisionsByWeek, template, weeks, now = Date.now()) {
  const today = ymdTZ(now), byDate = groupBy(logs, 'date'), t = withDefaults(template);
  const ok = (day) => {
    const ws = weekStartOf(day, t.weekStart), c = cfgForWeek(ws, t, weeks);
    const x = dayInfo(day, byDate[day], ((decisionsByWeek || {})[ws] || {})[day], c, now);
    return x.logged && x.s.l >= 1;
  };
  let n = 0, d = today;
  if (!ok(d)) d = add(d, -1); // اليوم الجاري لم ينتهِ بعد
  for (let i = 0; i < 400 && d >= t.weekStart && ok(d); i++, d = add(d, -1)) n++;
  return n;
}
