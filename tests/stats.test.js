// اختبارات الحساب والوقت: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { add, ymdTZ, dayStart, deadline, weekStartOf, tzStart } from '../src/util.js';
import { score, dayInfo, weekSummary, cfgForWeek, currentWeek, allWeeks, streak, anomalies, withDefaults, DEFAULT_CONFIG } from '../src/stats.js';

const C = withDefaults({ weekStart: '2026-11-29' });
const at = (iso) => Date.parse(iso); // وقت بالـ UTC
const pst = (s, h, m = 0) => tzStart(s, h) + m * 60e3;

test('اليوم يبدأ 6 صباحًا بتوقيت المحيط الهادئ', () => {
  assert.equal(ymdTZ(pst('2026-11-29', 5, 59)), '2026-11-28');
  assert.equal(ymdTZ(pst('2026-11-29', 6, 0)), '2026-11-29');
  assert.equal(ymdTZ(pst('2026-11-29', 23, 59)), '2026-11-29');
  assert.equal(new Date(dayStart('2026-11-29')).toISOString(), '2026-11-29T14:00:00.000Z'); // 6 صباحًا PST
  assert.equal(new Date(dayStart('2026-07-01')).toISOString(), '2026-07-01T13:00:00.000Z'); // 6 صباحًا PDT
});

test('تغيير التوقيت الصيفي لا يزيح الساعة 6', () => {
  for (const d of ['2027-03-13', '2027-03-14', '2027-03-15', '2026-11-01', '2026-11-02']) {
    const t = dayStart(d);
    const h = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' }).format(t);
    assert.equal(+h, 6, d);
  }
});

test('المهلة نهاية اليوم التالي', () => {
  assert.equal(deadline('2026-11-29'), dayStart('2026-12-01'));
});

test('حساب الأسابيع تلقائيًا', () => {
  assert.equal(weekStartOf('2026-11-29', '2026-11-29'), '2026-11-29');
  assert.equal(weekStartOf('2026-12-05', '2026-11-29'), '2026-11-29');
  assert.equal(weekStartOf('2026-12-06', '2026-11-29'), '2026-12-06');
  assert.equal(weekStartOf('2026-11-20', '2026-11-29'), '2026-11-29');
  assert.equal(currentWeek(C, pst('2026-12-14', 9)), '2026-12-13');
  assert.equal(allWeeks(C, {}, pst('2026-12-14', 9)).length, 3);
});

test('النقاط والمستويات والمكافآت', () => {
  assert.deepEqual(score({ en: 6, dh: 6, qi: 1, rd: 4 }, C), { pts: 15, bonus: 0, total: 15, l: 1 });
  assert.deepEqual(score({ en: 15, dh: 20, qi: 4, rd: 20 }, C), { pts: 53, bonus: 15, total: 68, l: 2 });
  assert.deepEqual(score({ en: 30, dh: 40, qi: 8, rd: 40 }, C), { pts: 106, bonus: 30, total: 136, l: 3 });
  assert.equal(score({ en: 31, dh: 41, qi: 8, rd: 41 }, C).total, 138); // كل زيادة تُحسب، والدقيقة الفردية من الذكر لا
  assert.equal(score({ en: 30, dh: 40, qi: 8, rd: 3 }, C).l, 0); // مهمة واحدة دون الأدنى تُسقط المستوى
  assert.equal(score({ en: -5, dh: 'x' }, C).total, 0);
});

test('التعديل بعد المهلة لا يُحتسب، والتسجيل المتأخر عليه غرامة', () => {
  const d = '2026-11-29', dl = deadline(d), now = dl + 864e5;
  const onTime = { date: d, v: { en: 30, dh: 40, qi: 8, rd: 40 }, ts: dl - 1000 };
  const after = { date: d, v: { en: 999, dh: 999, qi: 99, rd: 99 }, ts: dl + 1000 };
  const x = dayInfo(d, [onTime, after], false, C, now);
  assert.equal(x.used, onTime); assert.equal(x.late, false); assert.equal(x.ignored, 1); assert.equal(x.fines, 0);
  const y = dayInfo(d, [after], false, C, now);
  assert.equal(y.late, true); assert.equal(y.fines, C.penLate);
  const z = dayInfo(d, [], false, C, now);
  assert.equal(z.late, true); assert.equal(z.below, true); assert.equal(z.fines, C.penLate + C.penMin);
  const ex = dayInfo(d, [], true, C, now);
  assert.equal(ex.fines, 0);
});

test('اليوم الجاري لا غرامة فيه قبل انتهائه', () => {
  const d = '2026-11-29', now = pst(d, 12);
  const x = dayInfo(d, [], false, C, now);
  assert.equal(x.fines, 0); assert.equal(x.pending, true);
});

test('ملخص الأسبوع، ونسخة إعدادات كل أسبوع', () => {
  const ev = [{ date: '2026-11-29', v: { en: 30, dh: 40, qi: 8, rd: 40 }, ts: pst('2026-11-29', 20) }];
  const r = weekSummary(ev, {}, C, pst('2026-11-30', 9));
  assert.equal(r.total, 136); assert.equal(r.lv[3], 1); assert.equal(r.fines, 0);
  const weeks = { '2026-11-29': { bonusFull: 100 } };
  const c2 = cfgForWeek('2026-11-29', { weekStart: '2026-11-29', bonusFull: 5 }, weeks);
  assert.equal(c2.bonusFull, 100);
  assert.equal(cfgForWeek('2026-12-06', { weekStart: '2026-11-29', bonusFull: 5 }, weeks).bonusFull, 5);
});

test('سلسلة الأيام وأيام العذر لا تقطعها', () => {
  const full = { en: 6, dh: 6, qi: 1, rd: 4 };
  const ev = ['2026-11-29', '2026-11-30', '2026-12-02'].map((d) => ({ date: d, v: full, ts: pst(d, 20) }));
  assert.equal(streak(ev, { '2026-12-01': true }, C, {}, pst('2026-12-02', 21)), 3); // يوم العذر لا يُعدّ ولا يقطع
  assert.equal(streak(ev, {}, C, {}, pst('2026-12-02', 21)), 1);
  assert.equal(streak(ev.slice(0, 2), {}, C, {}, pst('2026-12-01', 9)), 2); // اليوم الجاري لم يُسجَّل بعد
});

test('كشف القيم غير المعقولة', () => {
  assert.deepEqual(anomalies({ en: 500, dh: 40 }, C), ['الإنجليزية']);
  assert.deepEqual(anomalies({ en: 30 }, C), []);
});

test('القيم الافتراضية', () => {
  assert.equal(DEFAULT_CONFIG.penMin, 5000);
  assert.equal(DEFAULT_CONFIG.penLate, 2500);
  assert.equal(add('2026-12-31', 1), '2027-01-01');
  assert.ok(at('2026-01-01T00:00:00Z') > 0);
});
