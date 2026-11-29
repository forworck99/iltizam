// أدوات عامة: التواريخ بتوقيت المشرف، والهروب من HTML
export const TZ = 'America/Los_Angeles';
export const ADMIN_EMAIL = 'forworck56@gmail.com';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const N = (x) => `<span class="n">${esc(x)}</span>`;

const ymdFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });

// وقت الفجر في سياتل (طريقة ISNA بزاوية 15 درجة)، بالميلي ثانية
const LAT = 47.6062, LNG = -122.3321, FAJR_ANGLE = 15;
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI, fix = (a, b) => ((a % b) + b) % b;
export function fajrAt(s) {
  const [y, m, d] = String(s).split('-').map(Number);
  const base = Date.UTC(y, m - 1, d);
  const D = (base + 20 * 3600e3) / 864e5 + 2440587.5 - 2451545;
  const g = fix(357.529 + 0.98560028 * D, 360), q = fix(280.459 + 0.98564736 * D, 360);
  const L = fix(q + 1.915 * Math.sin(rad(g)) + 0.02 * Math.sin(rad(2 * g)), 360), e = 23.439 - 0.00000036 * D;
  const RA = fix(deg(Math.atan2(Math.cos(rad(e)) * Math.sin(rad(L)), Math.cos(rad(L)))) / 15, 24);
  let eq = q / 15 - RA; eq -= 24 * Math.round(eq / 24);
  const dec = deg(Math.asin(Math.sin(rad(e)) * Math.sin(rad(L))));
  const noon = 12 - LNG / 15 - eq;
  const T = deg(Math.acos((-Math.sin(rad(FAJR_ANGLE)) - Math.sin(rad(LAT)) * Math.sin(rad(dec))) / (Math.cos(rad(LAT)) * Math.cos(rad(dec))))) / 15;
  return base + (noon - T) * 3600e3;
}
// «اليوم» في التحدي يبدأ من الفجر إلى الفجر
export const ymdTZ = (t = Date.now()) => { const d = ymdFmt.format(new Date(t)); return t < fajrAt(d) ? add(d, -1) : d; };

export const parse = (s) => { const [a, b, c] = String(s).split('-').map(Number); return new Date(Date.UTC(a, b - 1, c)); };
export const add = (s, n) => { const d = parse(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const dm = (s) => { const d = parse(s); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };
export const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export const dn = (s) => DAYS[parse(s).getUTCDay()];

const partsFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
function tzOffset(t) {
  const p = partsFmt.formatToParts(new Date(t));
  const g = (k) => +p.find((x) => x.type === k).value;
  return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute'), g('second')) - t;
}
// بداية اليوم (منتصف الليل) بتوقيت المشرف، بالميلي ثانية
export function tzStart(s) {
  const base = parse(s).getTime();
  let t = base - tzOffset(base);
  const o2 = tzOffset(t);
  if (base - o2 !== t) t = base - o2;
  return t;
}
// مهلة تسجيل اليوم: فجر اليوم الذي بعد التالي، أي نهاية اليوم الذي يليه
export const deadline = (s) => fajrAt(add(s, 2));

export const fmtClock = (t) => new Intl.DateTimeFormat('ar', { timeZone: TZ, numberingSystem: 'latn', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
export const fmtTime = (t) => new Intl.DateTimeFormat('ar', { timeZone: TZ, numberingSystem: 'latn', weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
