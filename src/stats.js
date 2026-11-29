// كل الحسابات تُستخرج من سجل الأحداث، ولا يُخزَّن عدّاد جاهز
import { add, deadline, ymdTZ } from './util.js';

export const LV = ['دون الأدنى', 'الأدنى', 'المتوسط', 'الكامل'];

export const DEFAULT_CONFIG = {
  title: 'تحدي الالتزام',
  weekStart: '2026-11-29',
  bet: 30, penMin: 5000, penLate: 2500, bonusMid: 15, bonusFull: 30,
  tasks: [
    { id: 'en', name: 'الإنجليزية', unit: 'دقيقة', min: 6, mid: 15, full: 30, per: 1, pts: 1 },
    { id: 'dh', name: 'الذكر', unit: 'دقيقة', min: 6, mid: 20, full: 40, per: 2, pts: 1 },
    { id: 'qi', name: 'القيام', unit: 'ثمن', min: 1, mid: 4, full: 8, per: 1, pts: 2 },
    { id: 'rd', name: 'قراءة البقرة', unit: 'ثمن', min: 4, mid: 20, full: 40, per: 1, pts: 1 },
  ],
};

export function withDefaults(cfg) {
  const c = Object.assign({}, DEFAULT_CONFIG, cfg || {});
  if (!Array.isArray(c.tasks)) c.tasks = DEFAULT_CONFIG.tasks;
  if (!c.weekStart) c.weekStart = ymdTZ();
  return c;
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
  const bonus = l === 3 ? +c.bonusFull : l === 2 ? +c.bonusMid : 0;
  return { pts, bonus, total: pts + bonus, l };
}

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
  if (excused) return { d, s, logged, used, edits, ignored, ex: true, late: false, below: false, fines: 0, pending: false };
  const passed = now >= dl;
  const late = logged ? !onTime.length : passed;
  const below = d < today && s.l === 0 && (logged || passed);
  const fines = (below ? +c.penMin : 0) + (late ? +c.penLate : 0);
  return { d, s, logged, used, edits, ignored, ex: false, late, below, fines, pending: !logged && !passed };
}

export function weekSummary(events, excuses, c, now = Date.now()) {
  const today = ymdTZ(now);
  const byDate = {};
  for (const e of events || []) (byDate[e.date] ||= []).push(e);
  const rows = weekDays(c).filter((d) => d <= today).map((d) => dayInfo(d, byDate[d], (excuses || {})[d], c, now, today));
  const r = { rows, total: 0, lv: [0, 0, 0, 0], fines: 0, lateN: 0, belowN: 0 };
  for (const x of rows) {
    r.total += x.s.total;
    if (x.logged) r.lv[x.s.l]++;
    r.fines += x.fines;
    if (x.late) r.lateN++;
    if (x.below) r.belowN++;
  }
  return r;
}
