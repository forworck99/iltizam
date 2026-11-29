// اختبارات الحساب والوقت: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { add, ymdTZ, dayStart, weekStartOf, tzStart } from '../src/util.js';
import { score, dayInfo, weekSummary, cfgForWeek, currentWeek, allWeeks, streak, anomalies, withDefaults, dayDeadline, weekEnd, DEFAULT_CONFIG } from '../src/stats.js';

const C = withDefaults({ weekStart: '2026-11-29' });
const W = Object.assign({}, C, { weekStart: '2026-11-29' });
const pst = (s, h, m = 0) => tzStart(s, h) + m * 60e3;
const MIN = 60e3;
const FULL = { en: 30, dh: 40, qi: 8, rd: 40 }, MID = { en: 15, dh: 20, qi: 4, rd: 20 }, LOW = { en: 6, dh: 6, qi: 1, rd: 4 };
const log = (date, v, ts, kind = 'log', note = '') => ({ date, v, ts, kind, note });

test('اليوم يبدأ 6 صباحًا، ولا يتأثر بالتوقيت الصيفي', () => {
  assert.equal(ymdTZ(pst('2026-11-29', 5, 59)), '2026-11-28');
  assert.equal(ymdTZ(pst('2026-11-29', 6, 0)), '2026-11-29');
  for (const d of ['2027-03-13', '2027-03-14', '2027-03-15', '2026-11-01', '2026-11-02']) {
    const h = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' }).format(dayStart(d));
    assert.equal(+h, 6, d);
  }
});

test('المهلة 24 ساعة بعد نهاية اليوم، وآخر يوم ينتهي مع الأسبوع', () => {
  assert.equal(dayDeadline('2026-11-29', '2026-11-29'), dayStart('2026-12-01'));
  assert.equal(dayDeadline('2026-12-05', '2026-11-29'), dayStart('2026-12-06'));
  assert.equal(weekEnd('2026-11-29'), dayStart('2026-12-06'));
});

test('الأسابيع تتقدّم تلقائيًا', () => {
  assert.equal(weekStartOf('2026-12-06', '2026-11-29'), '2026-12-06');
  assert.equal(currentWeek(C, pst('2026-12-14', 9)), '2026-12-13');
  assert.equal(allWeeks(C, {}, pst('2026-12-14', 9)).length, 3);
});

test('النقاط والمستويات والمكافآت', () => {
  assert.equal(score(LOW, C).total, 15);
  assert.equal(score(MID, C).total, 68);
  assert.equal(score(FULL, C).total, 136);
  assert.equal(score({ en: 30, dh: 40, qi: 8, rd: 3 }, C).l, 0);
  assert.equal(score({ en: 90, dh: 400, qi: 20, rd: 99 }, C).total, 136); // لا يُحسب ما زاد على الكامل
});

test('30 دقيقة للتعديل الحر، وما بعدها لا يُحتسب', () => {
  const d = '2026-11-29', t0 = pst(d, 20), now = pst(d, 23);
  const x = dayInfo(d, [log(d, LOW, t0), log(d, MID, t0 + 29 * MIN), log(d, FULL, t0 + 31 * MIN)], null, W, now);
  assert.equal(x.s.total, 68); assert.equal(x.ignored, 1); // الحفظ بعد 30 دقيقة لا يُحتسب
  assert.equal(x.canFix, true); assert.equal(x.editable, false);
});

test('تصحيح بالنقص يُعتمد فورًا، وبالزيادة تُعلَّق الزيادة', () => {
  const d = '2026-11-29', t0 = pst(d, 20), now = pst(d, 23);
  const lower = dayInfo(d, [log(d, MID, t0), log(d, LOW, t0 + 40 * MIN, 'fix')], null, W, now);
  assert.equal(lower.s.total, 15); assert.equal(lower.fixPending, 0); assert.equal(lower.fixAuto, true); assert.equal(lower.canFix, false);
  const higher = dayInfo(d, [log(d, MID, t0), log(d, FULL, t0 + 40 * MIN, 'fix', 'نسيت القيام')], null, W, now);
  assert.equal(higher.s.total, 68); assert.equal(higher.fixPending, 68);
  const appr = dayInfo(d, [log(d, MID, t0), log(d, FULL, t0 + 40 * MIN, 'fix')], { action: 'approve' }, W, now);
  assert.equal(appr.s.total, 136); assert.equal(appr.fixPending, 0);
  const rej = dayInfo(d, [log(d, MID, t0), log(d, FULL, t0 + 40 * MIN, 'fix')], { action: 'reject' }, W, now);
  assert.equal(rej.s.total, 68); assert.equal(rej.fixPending, 0);
  // تصحيح ثانٍ لا يُحتسب
  const two = dayInfo(d, [log(d, MID, t0), log(d, LOW, t0 + 40 * MIN, 'fix'), log(d, FULL, t0 + 50 * MIN, 'fix')], null, W, now);
  assert.equal(two.s.total, 15);
});

test('التسجيل المتأخر معلق، واعتماده يُسقط غرامة الأدنى لا غرامة التأخر', () => {
  const d = '2026-11-29', dl = dayDeadline(d, '2026-11-29'), now = dl + 5 * 3600e3;
  const late = dayInfo(d, [log(d, FULL, dl + MIN)], null, W, now);
  assert.equal(late.late, true); assert.equal(late.s.total, 0); assert.equal(late.latePending, 136);
  assert.equal(late.fines, W.penLate); // أرقامه بلغت الأدنى فلا غرامة أدنى
  const lateLow = dayInfo(d, [log(d, { en: 1 }, dl + MIN)], null, W, now);
  assert.equal(lateLow.fines, W.penLate + W.penMin);
  const ok = dayInfo(d, [log(d, FULL, dl + MIN)], { action: 'approve' }, W, now);
  assert.equal(ok.s.total, 136); assert.equal(ok.latePending, 0); assert.equal(ok.fines, W.penLate);
  const no = dayInfo(d, [log(d, FULL, dl + MIN)], { action: 'reject' }, W, now);
  assert.equal(no.s.total, 0); assert.equal(no.fines, W.penLate + W.penMin);
});

test('يوم بلا تسجيل: غرامة التأخر فقط بعد المهلة، ولا شيء قبلها', () => {
  const d = '2026-11-29';
  assert.equal(dayInfo(d, [], null, W, pst('2026-11-30', 9)).fines, 0);
  assert.equal(dayInfo(d, [], null, W, dayDeadline(d, '2026-11-29') + MIN).fines, W.penLate);
});

test('الاعتماد النهائي يمنع ما يُسجَّل بعده', () => {
  const d = '2026-11-29', dl = dayDeadline(d, '2026-11-29'), fin = dl + 3600e3;
  const F = Object.assign({}, W, { finalAt: fin });
  const x = dayInfo(d, [log(d, FULL, fin + MIN)], null, F, fin + 2 * 3600e3);
  assert.equal(x.logged, false); assert.equal(x.fines, W.penLate);
});

test('تعديل المشرف يعتمد أرقامه، وتبقى غرامة التأخر', () => {
  const d = '2026-11-29', dl = dayDeadline(d, '2026-11-29');
  const x = dayInfo(d, [log(d, LOW, dl + MIN)], { action: 'set', v: MID }, W, dl + 3600e3);
  assert.equal(x.s.total, 68); assert.equal(x.fines, W.penLate);
  const y = dayInfo(d, [], { action: 'set', v: MID }, W, dl + 3600e3);
  assert.equal(y.s.total, 68); assert.equal(y.fines, W.penLate);
});

test('ملخص الأسبوع ونسخة إعدادات كل أسبوع', () => {
  const ev = [log('2026-11-29', FULL, pst('2026-11-29', 20))];
  const r = weekSummary(ev, {}, W, pst('2026-11-30', 9));
  assert.equal(r.total, 136); assert.equal(r.lv[3], 1); assert.equal(r.fines, 0);
  const weeks = { '2026-11-29': { bonusFull: 100 } };
  assert.equal(cfgForWeek('2026-11-29', { weekStart: '2026-11-29', bonusFull: 5 }, weeks).bonusFull, 100);
  assert.equal(cfgForWeek('2026-12-06', { weekStart: '2026-11-29', bonusFull: 5 }, weeks).bonusFull, 5);
});

test('سلسلة الأيام', () => {
  const ev = ['2026-11-29', '2026-11-30', '2026-12-01'].map((d) => log(d, LOW, pst(d, 20)));
  assert.equal(streak(ev, {}, C, {}, pst('2026-12-01', 21)), 3);
  assert.equal(streak(ev.slice(0, 2), {}, C, {}, pst('2026-12-01', 9)), 2);
});

test('كشف القيم غير المعقولة والقيم الافتراضية', () => {
  assert.deepEqual(anomalies({ en: 500, dh: 40 }, C), ['الإنجليزية']);
  assert.equal(DEFAULT_CONFIG.penMin, 5000); assert.equal(DEFAULT_CONFIG.penLate, 2500);
  assert.equal(add('2026-12-31', 1), '2027-01-01');
});
