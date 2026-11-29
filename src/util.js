// أدوات عامة: التواريخ بتوقيت المشرف، والهروب من HTML
export const TZ = 'America/Los_Angeles';
export const ADMIN_EMAIL = 'forworck56@gmail.com';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const N = (x) => `<span class="n">${esc(x)}</span>`;

const ymdFmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });

// «اليوم» في التحدي يبدأ الساعة 6 صباحًا وينتهي 6 صباح اليوم التالي
export const DAY_HOUR = 6;
export const dayStart = (s) => tzStart(s, DAY_HOUR);
export const ymdTZ = (t = Date.now()) => { const d = ymdFmt.format(new Date(t)); return t < dayStart(d) ? add(d, -1) : d; };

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
// ساعة معيّنة من يوم معيّن بتوقيت المشرف، بالميلي ثانية
export function tzStart(s, hour = 0) {
  const base = parse(s).getTime() + hour * 3600e3;
  let t = base - tzOffset(base);
  const o2 = tzOffset(t);
  if (base - o2 !== t) t = base - o2;
  return t;
}
// مهلة تسجيل اليوم: نهاية اليوم الذي يليه (6 صباح اليوم الذي بعده)
export const deadline = (s) => dayStart(add(s, 2));

export const fmtClock = (t) => new Intl.DateTimeFormat('ar', { timeZone: TZ, numberingSystem: 'latn', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
export const fmtTime = (t) => new Intl.DateTimeFormat('ar', { timeZone: TZ, numberingSystem: 'latn', weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(t));
