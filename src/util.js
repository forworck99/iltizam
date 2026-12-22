// أدوات عامة: التواريخ بتوقيت المشرف، والهروب من HTML
export const TZ = 'America/Los_Angeles';
export const ADMIN_EMAIL = 'forworck56@gmail.com';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const N = (x) => `<span class="n">${esc(x)}</span>`;

// كل متسابق يُحسب يومه بتوقيت بلده، ونهاية الأسبوع وظهور النتائج بتوقيت المشرف
export const DEVICE_TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || TZ; } catch { return TZ; } })();
export const ZONES = [['America/Los_Angeles', 'سياتل'], ['Africa/Nouakchott', 'موريتانيا'], ['America/New_York', 'نيويورك'], ['Asia/Riyadh', 'السعودية']];
export const zoneName = (tz) => (ZONES.find((z) => z[0] === tz) || [tz, tz])[1];
const F = {};
const ymdF = (tz) => (F['y' + tz] ||= new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }));
const partsF = (tz) => (F['p' + tz] ||= new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }));

// «اليوم» في التحدي يبدأ الساعة 6 صباحًا وينتهي 6 صباح اليوم التالي
export const DAY_HOUR = 6;
// ساعة بداية اليوم تختلف من متسابق لآخر (h)، وافتراضها 6 صباحًا
export const dayStart = (s, tz = TZ, h = DAY_HOUR) => tzStart(s, h ?? DAY_HOUR, tz);
// اليوم المحذوف يُعامَل كأنه اليوم التالي له، فيُفتح ما بعده مبكرًا
export const ymdTZ = (t = Date.now(), tz = TZ, h = DAY_HOUR) => { let d = ymdF(tz).format(new Date(t)); if (t < dayStart(d, tz, h)) d = add(d, -1); while (SKIP_DAYS.includes(d)) d = add(d, 1); return d; };
export const hourLabel = (h) => { h = +h || 0; return h === 0 ? '12 منتصف الليل' : h < 12 ? `${h} صباحًا` : h === 12 ? '12 ظهرًا' : `${h - 12} مساءً`; };

export const parse = (s) => { const [a, b, c] = String(s).split('-').map(Number); return new Date(Date.UTC(a, b - 1, c)); };
export const add = (s, n) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const dm = (s) => { const d = parse(s); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
export const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export const dn = (s) => DAYS[parse(s).getUTCDay()];
export const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
// بداية الأسبوع الذي يقع فيه يوم معيّن، انطلاقًا من أول أسبوع في التحدي
// عند كل تاريخ هنا يبدأ أسبوع جديد، ويُقصَر الأسبوع الذي قبله (6/12 أحد ← 19/12 سبت)
export const WEEK_CUTS = ['2026-12-19', '2026-12-22'];
// أيام محذوفة من التحدي: لا تُسجَّل ولا غرامة عليها (من الخميس 17/12 إلى الاثنين 21/12)
export const SKIP_DAYS = ['2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21'];
export const isSkip = (d) => SKIP_DAYS.includes(d);
export const weekStartOf = (d, anchor) => {
  while (isSkip(d)) d = add(d, 1);
  let a = anchor;
  for (const c of WEEK_CUTS) if (c > a && d >= c) a = c;
  return d < a ? a : add(a, Math.floor(daysBetween(a, d) / 7) * 7);
};
export const weekLen = (ws) => { for (const c of WEEK_CUTS) if (c > ws && c < add(ws, 7)) return daysBetween(ws, c); return 7; };
export const weekLast = (ws) => { let d = add(ws, weekLen(ws) - 1); while (isSkip(d) && d > ws) d = add(d, -1); return d; };
export const nextWeek = (ws) => add(ws, weekLen(ws));

function tzOffset(t, tz = TZ) {
  const p = partsF(tz).formatToParts(new Date(t));
  const g = (k) => +p.find((x) => x.type === k).value;
  return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second')) - t;
}
// ساعة معيّنة من يوم معيّن بتوقيت منطقة معيّنة، بالميلي ثانية
export function tzStart(s, hour = 0, tz = TZ) {
  const base = parse(s).getTime() + hour * 3600e3;
  let t = base - tzOffset(base, tz);
  const o2 = tzOffset(t, tz);
  if (base - o2 !== t) t = base - o2;
  return t;
}
// مهلة تسجيل اليوم: 24 ساعة بعد نهايته
export const deadline = (s, tz = TZ, h = DAY_HOUR) => dayStart(add(s, 2), tz, h);

export const fmtDur = (ms) => { const m = Math.max(0, Math.round(ms / 60000)); const h = Math.floor(m / 60); return h ? `${h} س ${m % 60} د` : `${m} د`; };
export const fmtClock = (t, tz = TZ) => new Intl.DateTimeFormat('ar', { timeZone: tz, numberingSystem: 'latn', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
export const fmtTime = (t, tz = TZ) => new Intl.DateTimeFormat('ar', { timeZone: tz, numberingSystem: 'latn', weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
