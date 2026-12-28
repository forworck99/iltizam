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

test('المهلة 24 ساعة بعد نهاية اليوم، ومنها آخر يوم في الأسبوع', () => {
  assert.equal(dayDeadline('2026-11-29'), dayStart('2026-12-01'));
  assert.equal(dayDeadline('2026-12-05'), dayStart('2026-12-07'));
  assert.equal(weekEnd('2026-11-29'), dayStart('2026-12-06'));
});

test('الأسابيع تتقدّم تلقائيًا', () => {
  assert.equal(weekStartOf('2026-12-06', '2026-11-29'), '2026-12-06');
  assert.equal(currentWeek(C, pst('2026-12-14', 9)), '2026-12-13');
  assert.equal(allWeeks(C, {}, pst('2026-12-14', 9)).length, 2); // أسبوع 13/12 مُلغى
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

test('بعد المهلة لا يُقبل التسجيل أبدًا، وعلى اليوم الغرامتان', () => {
  const d = '2026-11-29', dl = dayDeadline(d), now = dl + 5 * 3600e3;
  const late = dayInfo(d, [log(d, FULL, dl + MIN)], null, W, now);
  assert.equal(late.logged, false); assert.equal(late.s.total, 0); assert.equal(late.closed, true);
  assert.equal(late.fines, W.penLate + W.penMin);
  const ok = dayInfo(d, [log(d, FULL, dl - MIN)], null, W, now);
  assert.equal(ok.logged, true); assert.equal(ok.s.total, 136); assert.equal(ok.fines, 0);
});

test('يوم بلا تسجيل: لا غرامة قبل انتهاء مهلته', () => {
  const d = '2026-11-29';
  assert.equal(dayInfo(d, [], null, W, pst('2026-11-30', 9)).fines, 0);
  assert.equal(dayInfo(d, [], null, W, dayDeadline(d) - MIN).fines, 0);
  assert.equal(dayInfo(d, [], null, W, dayDeadline(d) + MIN).fines, W.penLate + W.penMin);
});

test('كل متسابق بتوقيت بلده', () => {
  const M = Object.assign({}, W, { tz: 'Africa/Nouakchott' });
  // الساعة 7 صباحًا في موريتانيا = 11 مساءً في سياتل من اليوم السابق
  const t = Date.UTC(2026, 11, 1, 7, 0);
  assert.equal(ymdTZ(t, 'Africa/Nouakchott'), '2026-12-01');
  assert.equal(ymdTZ(t), '2026-11-30');
  assert.equal(new Date(dayDeadline('2026-11-29', 'Africa/Nouakchott')).toISOString(), '2026-12-01T06:00:00.000Z');
  const x = dayInfo('2026-11-29', [], null, M, Date.UTC(2026, 11, 1, 6, 1));
  assert.equal(x.closed, true);
  assert.equal(dayInfo('2026-11-29', [], null, W, Date.UTC(2026, 11, 1, 6, 1)).closed, false);
});

test('تعديل المشرف يعتمد أرقامه، ويلغي غرامة التأخر', () => {
  const d = '2026-11-29', dl = dayDeadline(d);
  const x = dayInfo(d, [log(d, LOW, dl - MIN)], { action: 'set', v: MID }, W, dl + 3600e3);
  assert.equal(x.s.total, 68); assert.equal(x.fines, 0);
  const y = dayInfo(d, [], { action: 'set', v: MID }, W, dl + 3600e3);
  assert.equal(y.s.total, 68); assert.equal(y.fines, 0);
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

test('رهان الأسبوع الثابت 30000', async () => {
  const { cfgForWeek } = await import('../src/stats.js');
  assert.equal(cfgForWeek('2026-11-29', {}, { '2026-11-29': { bet: 30 } }).bet, 30000);
  assert.equal(cfgForWeek('2026-12-06', {}, {}).bet, 10000);
});

test('الخطة 5: ست مهام وقصة من أسبوع 6/12', () => {
  const c = cfgForWeek('2026-12-06', C, { '2026-12-06': { tasks: C.tasks } });
  assert.equal(c.plan, 5);
  assert.equal(c.story, 100);
  assert.deepEqual(c.tasks.map((t) => t.id), ['dh', 'sb', 'rd', 'qi', 'sp', 'en']);
  const sp = c.tasks.find((t) => t.id === 'sp');
  assert.deepEqual([sp.min, sp.mid, sp.full, sp.pts], [3, 6, 11, 2]);
  // الأسبوع السابق لا يتغير
  const old = cfgForWeek('2026-11-29', C, { '2026-11-29': { tasks: C.tasks } });
  assert.equal(old.tasks.length, 4); assert.ok(!old.story);
  // الكامل كله: 20+30+40+16+22+30 = 158 ومكافأة 30
  const s = score({ dh: 20, sb: 30, rd: 40, qi: 8, sp: 11, en: 30 }, c);
  assert.equal(s.pts, 158); assert.equal(s.l, 3);
  assert.equal(score({ dh: 5, sb: 5, rd: 4, qi: 1, sp: 3, en: 5 }, c).l, 1);
  assert.equal(score({ dh: 10, sb: 15, rd: 20, qi: 4, sp: 6, en: 15 }, c).l, 2);
});

test('بداية اليوم 12 منتصف الليل لمتسابق و6 صباحًا لآخر', () => {
  const t = pst('2026-12-07', 3); // 3 فجرًا بتوقيت سياتل
  assert.equal(ymdTZ(t, 'America/Los_Angeles', 0), '2026-12-07');
  assert.equal(ymdTZ(t, 'America/Los_Angeles', 6), '2026-12-06');
  const c = Object.assign(cfgForWeek('2026-12-06', C, {}), { tz: 'America/Los_Angeles', hour: 0 });
  assert.equal(dayInfo('2026-12-06', [], null, c, t).deadline, pst('2026-12-08', 0));
});

test('القصة: اعتماد +100، رفض −100، وعدم التسجيل −100', () => {
  const c = Object.assign(cfgForWeek('2026-12-06', C, {}), { tz: 'America/Los_Angeles', hour: 6 });
  const claim = log('2026-12-08', { story: 1 }, pst('2026-12-08', 10), 'log', '#story');
  const mid = pst('2026-12-09', 12), after = weekEnd('2026-12-06') + 60e3;
  let r = weekSummary([claim], {}, c, mid);
  assert.equal(r.story.state, 'claimed'); assert.equal(r.story.pts, 0);
  // تسجيل القصة لا يُحسب يومًا
  assert.equal(r.rows.find((x) => x.d === '2026-12-08').logged, false);
  assert.equal(weekSummary([claim], { story: { action: 'approve' } }, c, after).story.pts, 100);
  assert.equal(weekSummary([claim], { story: { action: 'reject' } }, c, after).story.pts, -100);
  assert.equal(weekSummary([], {}, c, mid).story.state, 'none');
  const miss = weekSummary([], {}, c, after);
  assert.equal(miss.story.state, 'missed'); assert.equal(miss.story.pts, -100);
  // تسجيل بعد نهاية الأسبوع لا يُقبل
  const lateClaim = log('2026-12-12', { story: 1 }, after + 1000, 'log', '#story');
  assert.equal(weekSummary([lateClaim], {}, c, after + 2000).story.state, 'missed');
});

test('الأسابيع: 13/12 قصير، و19/12 ملغى، ثم من الثلاثاء 22/12', async () => {
  const { weekStartOf, weekLen, nextWeek } = await import('../src/util.js');
  const { weekDays } = await import('../src/stats.js');
  assert.equal(weekStartOf('2026-12-16', '2026-11-29'), '2026-12-13');
  for (const d of ['2026-12-17', '2026-12-19', '2026-12-21', '2026-12-22', '2026-12-28']) assert.equal(weekStartOf(d, '2026-11-29'), '2026-12-22');
  assert.equal(weekStartOf('2026-12-29', '2026-11-29'), '2026-12-29');
  assert.equal(weekLen('2026-12-22'), 7);
  assert.equal(nextWeek('2026-12-22'), '2026-12-29');
  assert.equal(weekDays({ weekStart: '2026-12-22' }).at(-1), '2026-12-28');
  assert.equal(weekEnd('2026-12-22'), pst('2026-12-29', 6));
  assert.deepEqual(allWeeks(C, {}, pst('2026-12-30', 12)).map((w) => w.weekStart), ['2026-11-29', '2026-12-06', '2026-12-22', '2026-12-29']);
});

test('الخطة 6: ثماني مهام وامتحان بلا قصة', () => {
  const c = cfgForWeek('2026-12-19', C, { '2026-12-19': { tasks: C.tasks, plan: 5 } });
  assert.equal(c.plan, 7); assert.equal(c.story, 0); assert.equal(c.exam, 100);
  assert.equal(c.tasks.length, 9); assert.equal(c.tasks[3].id, 'rd');
  assert.equal(cfgForWeek('2026-12-13', C, { '2026-12-13': { plan: 5, tasks: C.tasks } }).plan, 5);
  const cc = Object.assign({}, c, { tz: 'America/Los_Angeles', hour: 6 });
  assert.equal(weekSummary([], {}, cc, pst('2026-12-20', 12)).exam.state, 'pending');
  assert.equal(weekSummary([], { exam: { action: 'reject' } }, cc, pst('2026-12-20', 12)).exam.pts, -100);
  assert.equal(weekSummary([], { exam: { action: 'approve' } }, cc, pst('2026-12-20', 12)).exam.pts, 0);
  assert.equal(weekSummary([], {}, cc, pst('2026-12-20', 12)).story, null);
});

test('أسبوع الثلاثاء يُفتح مبكرًا لأن ما قبله محذوف', () => {
  assert.equal(ymdTZ(pst('2026-12-21', 22), 'America/Los_Angeles', 0), '2026-12-22');
  assert.equal(currentWeek(C, pst('2026-12-21', 22)), '2026-12-22');
  assert.ok(!allWeeks(C, {}, pst('2026-12-23', 12)).some((w) => w.weekStart === '2026-12-13' || w.weekStart === '2026-12-19'));
});

test('الخطة 8: أذكار الصباح والمساء، ويوم الراحة، والخسارة التلقائية', async () => {
  const { dayCfg, rankPlayers, isTie, hasWinner } = await import('../src/stats.js');
  const c = Object.assign(cfgForWeek('2026-12-22', C, {}), { tz: 'America/Los_Angeles', hour: 0 });
  assert.equal(c.plan, 9); assert.equal(c.tasks.length, 11); assert.equal(c.tasks.find((t) => t.id === 'pl').full, 10); assert.equal(c.bet, 20000);
  assert.equal(c.tasks[0].id, 'am'); assert.ok(c.tasks.some((t) => t.id === 'pm' && t.min === 3 && t.mid === 5 && t.full === 7));
  const full = Object.fromEntries(c.tasks.map((t) => [t.id, t.full]));
  const r = dayCfg(c, '2026-12-28');
  assert.equal(r.restDay, true); assert.equal(score(full, r).bonus, 0);
  const minPts = c.tasks.reduce((a, t) => a + t.min * t.pts, 0);
  assert.equal(score(full, r).pts, minPts);
  assert.ok(!dayCfg(c, '2026-12-27').restDay);
  const ps = [{ r: { total: 500, forfeit: true } }, { r: { total: 100 } }];
  const s = rankPlayers(ps);
  assert.equal(s[0].r.total, 100); assert.ok(!isTie(s)); assert.ok(hasWinner(s));
  assert.ok(hasWinner(rankPlayers([{ r: { total: 0, forfeit: true } }, { r: { total: 0 } }])));
  assert.equal(weekSummary([], { forfeit: { action: 'reject' } }, c, pst('2026-12-23', 12)).forfeit, true);
});

test('تجاهل حفظ نونو الخاطئ ليوم 19/12', () => {
  const c = Object.assign(cfgForWeek('2026-12-19', C, {}), { tz: 'Africa/Nouakchott', hour: 0 });
  const bad = Object.assign(log('2026-12-19', {}, Date.parse('2026-12-19T07:30:00Z')), { name: 'نونو' });
  const good = Object.assign(log('2026-12-19', { dh: 20 }, Date.parse('2026-12-19T07:50:00Z')), { name: 'نونو' });
  const now = Date.parse('2026-12-19T07:40:00Z');
  assert.equal(dayInfo('2026-12-19', [bad], null, c, now).logged, false);
  assert.equal(dayInfo('2026-12-19', [bad, good], null, c, now + 3e6).s.pts, 20);
});

test('حفظ قبل إضافة البقرة يبقى قابلًا للتعديل حتى المهلة', () => {
  const c = Object.assign(cfgForWeek('2026-12-19', C, {}), { tz: 'America/Los_Angeles', hour: 0 });
  const v = { dh: 20, sb: 20, qi: 8, du: 5, en: 30, sp: 15, or: 10, pl: 15 };
  const a = log('2026-12-19', v, pst('2026-12-19', 2));
  const b = log('2026-12-19', Object.assign({ rd: 40 }, v), pst('2026-12-19', 9));
  const x = dayInfo('2026-12-19', [a], null, c, pst('2026-12-19', 8));
  assert.equal(x.editable, true);
  assert.equal(dayInfo('2026-12-19', [a, b], null, c, pst('2026-12-19', 10)).s.l, 3);
});

test('تعديل المشرف يلغي الغرامات إن بلغ الأدنى، ويُبقي غرامة الأدنى فقط إن لم يبلغه', () => {
  const c = Object.assign(cfgForWeek('2026-12-22', C, {}), { tz: 'America/Los_Angeles', hour: 0 });
  const minV = Object.fromEntries(c.tasks.map((t) => [t.id, t.min]));
  const later = pst('2026-12-27', 12);
  // لم يسجّل اليوم، ثم عدّله المشرف إلى الأدنى
  assert.equal(dayInfo('2026-12-23', [], null, c, later).fines, 7500);
  assert.equal(dayInfo('2026-12-23', [], { action: 'set', v: minV }, c, later).fines, 0);
  assert.equal(dayInfo('2026-12-23', [], { action: 'set', v: { am: 3 } }, c, later).fines, 5000);
  // سجّل دون الأدنى، ثم رفعه المشرف
  const low = log('2026-12-23', { am: 1 }, pst('2026-12-23', 20));
  assert.equal(dayInfo('2026-12-23', [low], null, c, later).fines, 5000);
  assert.equal(dayInfo('2026-12-23', [low], { action: 'set', v: minV }, c, later).fines, 0);
});
