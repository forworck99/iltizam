// لوحة تحكم المشرف: ترى كل شيء، وتقرّ المعلقات، وتعدّل أي يوم، وتضبط التحدي كل أسبوع
import { esc, N, add, dm, dn, weekStartOf, TZ, ZONES, zoneName, hourLabel, DAY_HOUR, nextWeek } from './util.js';
import { withDefaults, cfgForWeek, currentWeek, allWeeks, weekDays, weekEnd, weekSummary, groupBy, pick, score, LV, needsPlan, V6_FROM, rankPlayers, hasWinner } from './stats.js';
import { $, $$, toast, errMsg, twoStep, lvClass, levelPill, dayBadges, dayLog, rulesCard, weekResults, overallBoard, weekLabel, dayLabel, STORY_TXT, storyCell, EXAM_TXT, examCell } from './ui.js';
import RULES from '../firestore.rules';

export function startAdmin(store, user, main, tabsEl, projectId) {
  const st = { cfg: null, cfgExists: false, users: [], logs: [], decs: {}, weeks: {}, oldEvents: [], tab: 'panel', week: null, open: null, editing: null, edit: null, editWeek: null, loaded: 0, ensured: false };
  const unsub = [];
  const NEED = 5;
  const ready = () => { if (st.loaded >= NEED) { ensure(); render(); } };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { st.tab = 'setup'; renderTabs(); main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p><p class="note">انشر قواعد الأمان الجديدة من الأسفل، ثم أعد فتح التطبيق.</p></section>` + setupHtml(); bindSetup(); };

  unsub.push(store.watchConfig(once((c) => { st.cfg = c; st.cfgExists = !!c; }), fail));
  unsub.push(store.watchUsers(once((u) => (st.users = u)), fail));
  unsub.push(store.watchAllLogs(once((l) => (st.logs = l)), fail));
  unsub.push(store.watchAllDecisions(once((d) => (st.decs = d)), fail));
  unsub.push(store.watchWeeks(once((w) => (st.weeks = w)), fail));
  unsub.push(store.watchAllEvents((e) => { st.oldEvents = e; if (st.loaded >= NEED) migrate(); }, () => {}));

  const T = () => withDefaults(st.cfg);
  const cfgOf = (ws) => cfgForWeek(ws, st.cfg, st.weeks);
  const nameOf = (uid) => { const u = st.users.find((k) => k.id === uid); return (u && (u.name || u.email)) || 'متسابق'; };
  const isNew = (ws) => !ws || ws >= V6_FROM;
  const tzOf = (uid, ws) => ((T().zones || {})[uid]) || (isNew(ws) && /نونو|nono/i.test(nameOf(uid)) ? 'Africa/Nouakchott' : TZ);
  const hourOf = (uid, ws) => { const ok = (h) => h !== undefined && h !== null && h !== ''; if (isNew(ws)) { const h = (T().hours || {})[uid]; return ok(h) ? +h : 0; } const h = (T().starts || {})[uid]; return ok(h) ? +h : /سيد/.test(nameOf(uid)) ? 0 : DAY_HOUR; };
  const isPlayer = (u) => (u.email || '').toLowerCase() !== (user.email || '').toLowerCase();

  // يحفظ إعدادات كل أسبوع مضى أو جارٍ، حتى لا يغيّر تعديلٌ لاحق نتائجه
  async function ensure() {
    if (st.ensured) return; st.ensured = true;
    try {
      let t = T();
      // الخطة 5: تُحفظ في القالب وفي كل أسبوع منها لم يُحفظ بعد
      const tp = needsPlan(currentWeek(t), t);
      if (tp) { t = Object.assign(JSON.parse(JSON.stringify(t)), JSON.parse(JSON.stringify(tp))); await store.saveConfig(t); }
      else if (!st.cfgExists) await store.saveConfig(JSON.parse(JSON.stringify(t)));
      for (const w of allWeeks(t, st.weeks)) { const wp = st.weeks[w.weekStart] && !st.weeks[w.weekStart].finalAt && needsPlan(w.weekStart, st.weeks[w.weekStart]); if (wp) await store.saveWeek(w.weekStart, JSON.parse(JSON.stringify(wp))); }
      for (const w of allWeeks(t, st.weeks)) if (!st.weeks[w.weekStart]) await store.saveWeek(w.weekStart, pick(t));
      await migrate();
    } catch (e) { console.warn(e); }
  }
  // ينقل تسجيلات الإصدارات السابقة إلى مجلدات الأسابيع، مرة واحدة
  let migrating = false;
  async function migrate() {
    if (migrating || st.loaded < NEED) return; migrating = true;
    try {
      const have = new Set(st.logs.map((l) => l.id)), a = T().weekStart;
      let n = 0;
      for (const e of st.oldEvents) if (!have.has(e.id) && e.date >= a) { await store.migrateLog(weekStartOf(e.date, a), e, nameOf(e.uid)); n++; }
      if (n) toast(`نُقل ${n} تسجيل قديم إلى النظام الجديد`);
    } catch (e) { console.warn(e); } finally { migrating = false; }
  }

  function players(ws) {
    const c = cfgOf(ws), logs = st.logs.filter((l) => l.ws === ws), by = groupBy(logs, 'uid');
    const ids = new Set([...st.users.filter(isPlayer).map((u) => u.id), ...Object.keys(by)]);
    return [...ids].map((id) => ({ id, name: nameOf(id), tz: tzOf(id, ws), hour: hourOf(id, ws), r: weekSummary(by[id] || [], ((st.decs[ws] || {})[id]) || {}, Object.assign({}, c, { tz: tzOf(id, ws), hour: hourOf(id, ws) })) }));
  }

  // كل المعلقات في كل الأسابيع
  function pendings() {
    const out = [];
    for (const w of allWeeks(T(), st.weeks)) if (!w.finalAt) for (const p of players(w.weekStart)) for (const x of p.r.rows) if (x.fixPending) out.push({ ws: w.weekStart, p, x });
    return out;
  }
  // القصص التي سجّلها المتسابقون ولم تُقرّ بعد
  function storyPendings() {
    const out = [];
    for (const w of allWeeks(T(), st.weeks)) if (!w.finalAt) for (const p of players(w.weekStart)) if (p.r.story && p.r.story.state === 'claimed') out.push({ ws: w.weekStart, p });
    return out;
  }
  // قرار المشرف في قصة الأسبوع: اعتماد +100 أو رفض −100
  // امتحان آخر الأسبوع: ناجح، أو راسب يُخصم منه
  function examPendings() {
    const out = [];
    for (const w of allWeeks(T(), st.weeks)) if (!w.finalAt && Date.now() >= weekEnd(w.weekStart)) for (const p of players(w.weekStart)) if (p.r.exam && p.r.exam.state === 'pending') out.push({ ws: w.weekStart, p });
    return out;
  }
  function examHtml(ws, p, c) {
    const s = p.r.exam; if (!s) return '';
    const btns = c.finalAt ? '' : `<div class="row decide"><button data-act="approve" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="exam">ناجح</button><button class="ghost" data-act="reject" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="exam">راسب −${N(s.P)}</button>${s.dec ? `<button class="ghost" data-act="clear" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="exam">إلغاء القرار</button>` : ''}</div>`;
    return `<div class="qitem"><div class="row between"><b>📝 ${esc(p.name)}</b><span>${examCell(s)} <span class="note">${esc(EXAM_TXT[s.state])}</span></span></div>${btns}</div>`;
  }
  function storyHtml(ws, p, c) {
    const s = p.r.story; if (!s) return '';
    const btns = c.finalAt ? '' : `<div class="row decide"><button data-act="approve" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="story">اعتماد +${N(s.P)}</button><button class="ghost" data-act="reject" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="story">رفض −${N(s.P)}</button>${s.dec ? `<button class="ghost" data-act="clear" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="story">إلغاء القرار</button>` : ''}</div>`;
    return `<div class="qitem"><div class="row between"><b>📖 ${esc(p.name)}</b><span>${storyCell(s)} <span class="note">${esc(STORY_TXT[s.state])}</span></span></div>
      ${s.claim ? `<p class="note">سجّل حفظها يوم ${esc(dn(s.claim.date))} ${N(dm(s.claim.date))}</p>` : ''}${btns}</div>`;
  }

  function renderTabs() {
    const n = st.loaded >= NEED ? pendings().length + storyPendings().length + examPendings().length : 0;
    const TABS = [['panel', 'لوحة التحكم'], ['queue', `المعلقات${n ? ` (${n})` : ''}`], ['set', 'الإعدادات'], ['people', 'المتسابقون'], ['setup', 'الإعداد']];
    tabsEl.hidden = false;
    tabsEl.innerHTML = TABS.map(([k, l]) => `<button class="${st.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    for (const b of $$('[data-tab]', tabsEl)) b.onclick = () => { st.tab = b.dataset.tab; st.edit = null; st.editing = null; render(true); };
  }
  renderTabs();

  function render(force) {
    if (st.loaded < NEED) return;
    renderTabs();
    if (st.tab === 'set') { if (force || !$('#ss')) renderSettings(); return; }
    if (st.tab === 'people') { if (force || !$('.ppl')) renderPeople(); return; }
    if (st.tab === 'setup') { main.innerHTML = setupHtml(); return bindSetup(); }
    if (!force && st.editing) return; // لا تمسح ما يكتبه المشرف
    if (st.tab === 'queue') return renderQueue();
    renderPanel();
  }

  // ── قرار المشرف لليوم: اعتماد، رفض، تعديل ──
  function decisionHtml(ws, p, x) {
    const c = cfgOf(ws), key = `${p.id}|${x.d}`, pend = x.latePending || x.fixPending;
    if (c.finalAt) return '<p class="note">🔒 الأسبوع مغلق نهائيًا.</p>';
    if (st.editing === key) {
      const v = Object.assign({}, x.used || (x.fix && x.fix.v) || (x.base && x.base.v) || {});
      return `<div class="edit-dec" data-key="${esc(key)}"><p><b>تعديل أرقام ${esc(p.name)} يوم ${dayLabel(x.d)}</b></p>
        <div class="grid3">${c.tasks.map((t) => `<div><label>${esc(t.name)} <span class="note">بال${esc(t.unit)}</span></label><input type="number" min="0" inputmode="numeric" data-ev="${esc(t.id)}" value="${esc(v[t.id] ?? 0)}"></div>`).join('')}</div>
        <p class="note" id="evs"></p>
        <div class="row"><button id="evsave">حفظ التعديل</button><button class="ghost" id="evc">إلغاء</button></div></div>`;
    }
    return `<div class="row decide">
      ${pend ? `<button data-act="approve" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="${x.d}">اعتماد</button><button class="ghost" data-act="reject" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="${x.d}">رفض</button>` : ''}
      <button class="ghost" data-act="edit" data-key="${esc(key)}">تعديل</button>
      ${x.dec ? `<button class="ghost" data-act="clear" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="${x.d}">إلغاء قرار المشرف</button>` : ''}</div>`;
  }
  function bindDecisions(rerender) {
    for (const b of $$('[data-act]', main)) {
      const a = b.dataset.act;
      if (a === 'edit') { b.onclick = () => { st.editing = b.dataset.key; rerender(); }; continue; }
      const run = async () => {
        try { await store.setDecision(b.dataset.ws, b.dataset.uid, b.dataset.d, a === 'clear' ? null : { action: a }); toast(a === 'approve' ? '✅ اعتُمد' : a === 'reject' ? 'رُفض' : 'أُلغي القرار'); }
        catch (e) { toast(errMsg(e)); }
      };
      if (a === 'reject' || a === 'clear') twoStep(b, 'اضغط مرة أخرى للتأكيد', run); else b.onclick = run;
    }
    const box = $('.edit-dec');
    if (box) {
      const [uid, d] = box.dataset.key.split('|'), ws = weekStartOf(d, T().weekStart), c = cfgOf(ws);
      const vals = () => Object.fromEntries($$('[data-ev]', box).map((i) => [i.dataset.ev, Math.max(0, Math.floor(+i.value || 0))]));
      const upd = () => { const s = score(vals(), c); $('#evs').innerHTML = `${LV[s.l]} · ${N(s.total)} نقطة`; };
      for (const i of $$('[data-ev]', box)) i.oninput = upd; upd();
      $('#evc').onclick = () => { st.editing = null; rerender(); };
      $('#evsave').onclick = async () => {
        try { await store.setDecision(ws, uid, d, { action: 'set', v: vals() }); st.editing = null; toast('✅ حُفظ التعديل'); rerender(); } catch (e) { toast(errMsg(e)); }
      };
    }
  }

  // ── لوحة التحكم ──
  function renderPanel() {
    const t = T(), cur = currentWeek(t), weeks = allWeeks(t, st.weeks).map((w) => w.weekStart);
    if (!st.week || !weeks.includes(st.week)) st.week = cur;
    const ws = st.week, c = cfgOf(ws), ps = players(ws), i = weeks.indexOf(ws), ended = Date.now() >= weekEnd(ws);
    const cells = (p) => weekDays(c).map((d) => { const x = p.r.rows.find((k) => k.d === d); return `<td><button class="cell ${lvClass(x)} ${st.open === p.id + '|' + d ? 'sel' : ''}" ${x ? `data-open="${esc(p.id)}" data-d="${d}"` : 'disabled'}>${x && (x.logged || x.dec) ? N(x.s.total) : '–'}${x && x.fixPending ? `<i>+${x.fixPending}</i>` : ''}${x && x.flags.length ? '<i>⚠️</i>' : ''}${x && x.dec ? '<i>✓</i>' : ''}</button></td>`; }).join('');
    let detail = '';
    if (st.open) {
      const [pid, d] = st.open.split('|'), p = ps.find((k) => k.id === pid), x = p && p.r.rows.find((k) => k.d === d);
      if (p && x) detail = `<div class="detail"><div class="row between"><b>${esc(p.name)} · ${dayLabel(d)}</b>${levelPill(x)}</div>
        <p>${dayBadges(x) || '<span class="note">لا ملاحظات</span>'}</p>
        <p class="note">المعتمد ${N(x.s.total)} نقطة${x.ignored ? ` · ${N(x.ignored)} حفظ بعد المدة لم يُحتسب` : ''}</p>
        ${x.flags.length ? `<p class="warn">⚠️ قيم غير معتادة في: ${esc(x.flags.join('، '))}</p>` : ''}
        ${dayLog(x, Object.assign({}, c, { tz: p.tz }))}${decisionHtml(ws, p, x)}</div>`;
    }
    main.innerHTML = `<section class="card hero">
      <div class="wnav"><button class="ghost sm" id="wp" ${i > 0 ? '' : 'disabled'} aria-label="الأسبوع السابق">›</button><h2>أسبوع ${weekLabel(ws)}${ws === cur ? ' <span class="pill l2">الحالي</span>' : ''}</h2><button class="ghost sm" id="wn" ${i < weeks.length - 1 ? '' : 'disabled'} aria-label="الأسبوع التالي">‹</button></div>
      ${ps.length ? `<div class="scroll"><table class="matrix"><thead><tr><th>المتسابق</th>${weekDays(c).map((d) => `<th class="num">${esc(dn(d).replace(/^ال/, '').slice(0, 3))}<br>${N(dm(d))}</th>`).join('')}<th class="num">المجموع</th></tr></thead><tbody>
        ${ps.map((p) => `<tr><td>${esc(p.name)}</td>${cells(p)}<td class="num"><b>${N(p.r.total)}</b>${p.r.fines ? `<br><span class="fine">${N(p.r.fines)}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>
        <div class="legend"><span class="l3">كامل</span><span class="l2">متوسط</span><span class="l1">أدنى</span><span class="hold">معلق</span><span class="miss">ناقص</span><span>+ تصحيح معلق</span><span>⚠️ قيم غريبة</span><span>✓ قرار المشرف</span></div>
        ${detail}` : '<p class="note">لم يسجّل أحد بعد. أرسل رابط التطبيق للمتسابقَين ليُنشئا حسابيهما.</p>'}
    </section>
    ${c.story && ps.length ? `<section class="card story"><h2>📖 قصة الأسبوع</h2>${ps.map((p) => storyHtml(ws, p, c)).join('')}<p class="note">اعتمادك يضيف ${N(c.story)} نقطة، ورفضك يخصم ${N(c.story)}. ومن لم يسجّلها حتى نهاية الأسبوع يُخصم منه ${N(c.story)}.</p></section>` : ''}
    ${+c.plan >= 8 && ps.length ? `<section class="card story"><h2>🛑 الخسارة التلقائية</h2>${ps.map((p) => `<div class="qitem"><div class="row between"><b>${esc(p.name)}</b><span class="${p.r.forfeit ? 'fine' : 'note'}">${p.r.forfeit ? 'خاسر هذا الأسبوع' : '–'}</span></div>${c.finalAt ? '' : `<div class="row decide">${p.r.forfeit ? `<button class="ghost" data-act="clear" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="forfeit">إلغاء الخسارة</button>` : `<button class="ghost" data-act="reject" data-ws="${ws}" data-uid="${esc(p.id)}" data-d="forfeit">اعتباره خاسرًا</button>`}</div>`}</div>`).join('')}<p class="note">لمن طلب من صاحبه أن يسامحه، أو تعاطف معه: يخسر الأسبوع، ويفوز الآخر بالجائزة كلها.</p></section>` : ''}
    ${c.exam && ps.length ? `<section class="card story"><h2>📝 امتحان الأسبوع</h2>${ps.map((p) => examHtml(ws, p, c)).join('')}<p class="note">في الأحزاب الستة المحفوظة. الراسب يُخصم منه ${N(c.exam)} نقطة، ولا شيء للناجح.</p></section>` : ''}
    <section class="card"><h2>النتائج ${c.finalAt ? '<span class="pill l3">نهائية</span>' : ended ? '<span class="pill l2">ظاهرة للجميع</span>' : '<span class="pill">تظهر عند نهاية الأسبوع</span>'}</h2>
      ${weekResults(ps, c)}
      ${ended ? (c.finalAt ? '<p class="note">🔒 اعتُمدت النتائج النهائية: أُغلق هذا الأسبوع نهائيًا، فلا تسجيل ولا تعديل.</p>' : `<p class="note">قبل الاعتماد النهائي يستطيع المتسابق تسجيل الأيام التي فاتته متأخرًا.${pendings().some((k) => k.ws === ws) ? ' ⚠ في هذا الأسبوع معلقات لم تقرّها بعد.' : ''}${storyPendings().some((k) => k.ws === ws) ? ' ⚠ قصة لم تقرّها بعد.' : ''}${examPendings().some((k) => k.ws === ws) ? ' ⚠ امتحان لم تقرّه بعد.' : ''}</p>`) : ''}
      <div class="row mt">${ended && !c.finalAt ? '<button id="fin">اعتماد النتائج النهائية</button>' : ''}<button class="ghost" id="csv" ${ps.length ? '' : 'disabled'}>تصدير CSV</button></div></section>`;

    main.insertAdjacentHTML('beforeend', board());
    $('#wp').onclick = () => { st.week = weeks[i - 1]; st.open = null; st.editing = null; renderPanel(); };
    $('#wn').onclick = () => { st.week = weeks[i + 1]; st.open = null; st.editing = null; renderPanel(); };
    for (const b of $$('[data-open]', main)) b.onclick = () => { const k = b.dataset.open + '|' + b.dataset.d; st.open = st.open === k ? null : k; st.editing = null; renderPanel(); };
    bindDecisions(renderPanel);
    $('#csv').onclick = () => exportCsv(ws, c, ps);
    twoStep($('#fin'), 'اضغط مرة أخرى: سيُغلق الأسبوع نهائيًا', async () => {
      try { await store.saveWeek(ws, { finalAt: Date.now() }); toast('✅ اعتُمدت النتائج النهائية'); } catch (e) { toast(errMsg(e)); }
    });
  }

  function board() {
    const ended = allWeeks(T(), st.weeks).filter((w) => Date.now() >= weekEnd(w.weekStart)), totals = {};
    for (const w of ended) {
      const ps = rankPlayers(players(w.weekStart));
      for (const p of ps) { const o = (totals[p.id] ||= { name: p.name, total: 0, wins: 0 }); o.total += p.r.total; }
      if (hasWinner(ps)) totals[ps[0].id].wins++;
    }
    return ended.length ? overallBoard(totals, ended.length) : '';
  }

  // ── المعلقات ──
  function renderQueue() {
    const list = pendings(), stories = storyPendings(), exams = examPendings();
    main.innerHTML = `<section class="card hero"><h2>بانتظار قرارك</h2>${exams.map(({ ws, p }) => examHtml(ws, p, cfgOf(ws))).join('')}${stories.map(({ ws, p }) => storyHtml(ws, p, cfgOf(ws))).join('')}${list.length || stories.length || exams.length ? list.map(({ ws, p, x }) => `<div class="qitem">
      <div class="row between"><b>${esc(p.name)} · ${dayLabel(x.d)}</b>${levelPill(x)}</div>
      <p>${dayBadges(x)}</p>
      ${x.fix && x.fix.note ? `<p class="quote">«${esc(x.fix.note)}»</p>` : ''}
      <details><summary>كل الحفظ ووقته</summary>${dayLog(x, Object.assign({}, cfgOf(ws), { tz: p.tz }))}</details>
      ${decisionHtml(ws, p, x)}</div>`).join('') : '<p class="note">✅ لا شيء معلق.</p>'}</section>`;
    bindDecisions(renderQueue);
  }

  function exportCsv(ws, c, ps) {
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = ['الأسبوع', 'المتسابق', 'اليوم', ...c.tasks.map((t) => `${t.name} (${t.unit})`), 'المستوى', 'النقاط المعتمدة', 'معلق تصحيح', 'متأخر', 'الغرامة', 'قرار المشرف', 'سبب التصحيح'];
    const lines = [head.map(q).join(',')];
    for (const p of ps) if (p.r.story) lines.push([ws, p.name, 'القصة', ...c.tasks.map(() => ''), STORY_TXT[p.r.story.state], p.r.story.pts, '', '', '', p.r.story.dec ? p.r.story.dec.action : '', ''].map(q).join(','));
    for (const p of ps) for (const x of p.r.rows) lines.push([ws, p.name, x.d, ...c.tasks.map((t) => (x.used ? x.used[t.id] ?? 0 : '')), x.logged ? LV[x.s.l] : 'لم يُسجَّل', x.s.total, x.fixPending, x.late ? 'نعم' : '', x.fines, x.dec ? x.dec.action : '', x.fix ? x.fix.note : ''].map(q).join(','));
    const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `iltizam-${ws}.csv`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('✅ جُهّز الملف');
  }

  // ── الإعدادات ──
  function renderSettings() {
    const t = T(), cur = currentWeek(t), next = nextWeek(cur);
    if (!st.editWeek) st.editWeek = cur;
    if (!st.edit) st.edit = JSON.parse(JSON.stringify(pick(cfgOf(st.editWeek))));
    const c = st.edit;
    const f = (k, l) => `<div><label for="s_${k}">${l}</label><input id="s_${k}" data-k="${k}" type="number" min="0" inputmode="numeric" value="${esc(c[k])}"></div>`;
    main.innerHTML = `<section class="card hero"><h2>إعدادات أسبوع</h2>
      <div class="seg"><button class="${st.editWeek === cur ? 'on' : ''}" data-ew="${cur}">هذا الأسبوع<br><small>${weekLabel(cur)}</small></button><button class="${st.editWeek === next ? 'on' : ''}" data-ew="${next}">الأسبوع القادم<br><small>${weekLabel(next)}</small></button></div>
      ${st.editWeek === cur ? '<p class="warn">⚠ تعديل هذا الأسبوع يعيد حساب أيامه التي مضت.</p>' : '<p class="note">يبدأ العمل بها من الأسبوع القادم، ولا تمسّ الأسبوع الحالي.</p>'}
      <label for="s_title">اسم التحدي</label><input id="s_title" data-k="title" data-t="text" value="${esc(c.title)}">
      <div class="grid3">${f('bonusMid', 'مكافأة المتوسط')}${f('bonusFull', 'مكافأة الكامل')}${f('bet', 'الرهان لكل واحد')}${f('penMin', 'غرامة الأدنى')}${f('penLate', 'غرامة التأخر')}${f('story', 'نقاط القصة')}${f('exam', 'خصم الراسب')}</div>
      <h2 class="mt">المهام</h2>
      ${c.tasks.map((tk, i) => `<div class="tasked"><div class="row"><input data-i="${i}" data-f="name" value="${esc(tk.name)}" aria-label="اسم المهمة" class="grow">
        <select data-i="${i}" data-f="unit" aria-label="الوحدة" class="unit">${['دقيقة', 'ثمن', 'صفحة', 'مرة', 'ركعة'].map((u) => `<option ${u === tk.unit ? 'selected' : ''}>${u}</option>`).join('')}</select>
        <button class="ghost sm" data-up="${i}" ${i ? '' : 'disabled'} aria-label="تقديم">▲</button><button class="ghost sm" data-del="${i}">حذف</button></div>
        <div class="grid3">${[['min', 'الأدنى'], ['mid', 'المتوسط'], ['full', 'الكامل'], ['per', 'لكل كم'], ['pts', 'نقاط']].map(([k, l]) => `<div><label>${l}</label><input type="number" min="0" inputmode="numeric" data-i="${i}" data-f="${k}" value="${esc(tk[k])}"></div>`).join('')}</div></div>`).join('')}
      <div class="row"><button class="ghost" id="at">إضافة مهمة</button><button class="ghost" id="cp">نسخ من الأسبوع الحالي</button></div>
      <div class="row mt"><button id="ss">حفظ إعدادات الأسبوع</button><button class="ghost" id="sr">تراجع</button></div>
      <p class="note">مثال: «لكل كم» ${N(2)} و«نقاط» ${N(1)} تعني نقطة لكل دقيقتين.</p></section>
      <section class="card"><h2>إعدادات عامة</h2>
        <label for="g_anchor">بداية أول أسبوع في التحدي</label><input id="g_anchor" type="date" value="${esc(t.weekStart)}">
        <p class="note">منه تُحسب الأسابيع تلقائيًا كل 7 أيام. لا تغيّره بعد بدء التحدي.</p>
        <div class="grid3"><div><label for="g_mw">مدة التحدي بالأسابيع</label><input id="g_mw" type="number" min="1" inputmode="numeric" value="${esc(t.minWeeks)}"></div><div><label for="g_dep">المبلغ المرهون</label><input id="g_dep" type="number" min="0" inputmode="numeric" value="${esc(t.deposit)}"></div><div><label for="g_pd">مهلة الدفع بالأيام</label><input id="g_pd" type="number" min="0" inputmode="numeric" value="${esc(t.payDays)}"></div></div>
        <div class="row mt"><button class="ghost" id="gs">حفظ</button></div></section>`;

    for (const b of $$('[data-ew]', main)) b.onclick = () => { st.editWeek = b.dataset.ew; st.edit = null; renderSettings(); };
    for (const i of $$('[data-k]', main)) i.oninput = () => { c[i.dataset.k] = i.dataset.t === 'text' ? i.value : +i.value; };
    for (const i of $$('[data-f]', main)) i.oninput = i.onchange = () => { c.tasks[+i.dataset.i][i.dataset.f] = i.type === 'number' ? +i.value : i.value; };
    for (const b of $$('[data-del]', main)) b.onclick = () => { if (c.tasks.length < 2) return toast('يجب أن تبقى مهمة واحدة على الأقل'); c.tasks.splice(+b.dataset.del, 1); renderSettings(); };
    for (const b of $$('[data-up]', main)) b.onclick = () => { const i = +b.dataset.up; [c.tasks[i - 1], c.tasks[i]] = [c.tasks[i], c.tasks[i - 1]]; renderSettings(); };
    $('#at').onclick = () => { c.tasks.push({ id: 't' + Date.now().toString(36), name: 'مهمة جديدة', unit: 'دقيقة', min: 1, mid: 5, full: 10, per: 1, pts: 1 }); renderSettings(); };
    $('#cp').onclick = () => { st.edit = JSON.parse(JSON.stringify(pick(cfgOf(cur)))); renderSettings(); toast('نُسخت إعدادات الأسبوع الحالي'); };
    $('#sr').onclick = () => { st.edit = null; renderSettings(); };
    twoStep($('#ss'), 'اضغط مرة أخرى للحفظ', async () => {
      const bad = c.tasks.find((k) => !String(k.name).trim() || !(+k.per > 0) || +k.min > +k.mid || +k.mid > +k.full);
      if (bad) return toast(`راجع «${bad.name || 'مهمة'}»: الأدنى ≤ المتوسط ≤ الكامل، و«لكل كم» أكبر من صفر`);
      const data = JSON.parse(JSON.stringify(pick(c)));
      try {
        await store.saveWeek(st.editWeek, data);
        if (st.editWeek === next || !st.weeks[next]) await store.saveConfig(Object.assign({}, JSON.parse(JSON.stringify(T())), data));
        toast('✅ حُفظت إعدادات أسبوع ' + dm(st.editWeek));
      } catch (e) { toast(errMsg(e)); }
    });
    twoStep($('#gs'), 'اضغط مرة أخرى للحفظ', async () => {
      const a = $('#g_anchor').value; if (!a) return toast('اختر التاريخ');
      const num = (id) => Math.max(0, Math.floor(+$(id).value || 0));
      try { await store.saveConfig(Object.assign({}, JSON.parse(JSON.stringify(T())), { weekStart: a, minWeeks: num('#g_mw') || 10, deposit: num('#g_dep'), payDays: num('#g_pd') })); st.ensured = false; toast('✅ حُفظ'); } catch (e) { toast(errMsg(e)); }
    });
  }

  // ── المتسابقون ──
  function renderPeople() {
    const ps = st.users.filter(isPlayer);
    main.innerHTML = `<section class="card ppl"><h2>المتسابقون</h2>${ps.length ? ps.map((p) => `<div class="person">
      <div class="row"><input class="grow" data-name="${esc(p.id)}" value="${esc(p.name || '')}" maxlength="40" aria-label="الاسم"><button class="ghost sm" data-ren="${esc(p.id)}">حفظ الاسم</button></div>
      <p class="note" dir="ltr">${esc(p.email || '')}</p>
      <div class="grid3"><div><label>توقيت بلده</label><select data-tz="${esc(p.id)}">${ZONES.map(([z, n]) => `<option value="${z}" ${z === tzOf(p.id) ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div><label>بداية يومه</label><select data-hr="${esc(p.id)}">${[0, 3, 4, 5, 6].map((h) => `<option value="${h}" ${h === hourOf(p.id) ? 'selected' : ''}>${hourLabel(h)}</option>`).join('')}</select></div></div></div>`).join('') : '<p class="note">لا أحد بعد.</p>'}
      <p class="note">يوم كل متسابق يبدأ في الساعة المختارة بتوقيت بلده، ونهاية الأسبوع وظهور النتائج الساعة 6 صباحًا بتوقيت ${esc(zoneName(TZ))}.</p></section>`;
    for (const sel of $$('[data-tz]', main)) sel.onchange = async () => {
      const t = JSON.parse(JSON.stringify(T()));
      t.zones = Object.assign({}, t.zones || {}, { [sel.dataset.tz]: sel.value });
      try { await store.saveConfig(t); toast(`✅ صار توقيته: ${zoneName(sel.value)}`); } catch (e) { toast(errMsg(e)); }
    };
    for (const sel of $$('[data-hr]', main)) sel.onchange = async () => {
      const t = JSON.parse(JSON.stringify(T()));
      t.hours = Object.assign({}, t.hours || {}, { [sel.dataset.hr]: +sel.value });
      try { await store.saveConfig(t); toast(`✅ صار يومه يبدأ الساعة ${hourLabel(+sel.value)}`); } catch (e) { toast(errMsg(e)); }
    };
    for (const b of $$('[data-ren]', main)) b.onclick = async () => {
      const n = main.querySelector(`[data-name="${b.dataset.ren}"]`).value.trim(); if (!n) return toast('اكتب الاسم');
      try { await store.setUserFlag(b.dataset.ren, { name: n }); toast('✅ حُفظ'); } catch (e) { toast(errMsg(e)); }
    };
  }

  function setupHtml() {
    const url = `https://console.firebase.google.com/project/${encodeURIComponent(projectId || '')}/firestore/databases/-default-/rules`;
    const link = location.href.split('?')[0].split('#')[0];
    return `<section class="card"><h2>قواعد الأمان</h2>
      <p>عند كل تحديث للقواعد: انسخها، ثم الصقها في صفحة القواعد في Firebase مكان القديمة، واضغط <b>Publish</b>.</p>
      <div class="row"><button id="cpr">نسخ القواعد</button><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">فتح صفحة القواعد</a></div>
      <details><summary>عرض القواعد</summary><pre class="code">${esc(RULES)}</pre></details></section>
      <section class="card"><h2>رابط المتسابقين</h2><p><a href="${esc(link)}">${esc(link)}</a></p><button class="ghost sm" id="cpl">نسخ الرابط</button>
      <p class="note">على الآيفون: يفتحانه في Safari، ثم «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية».</p></section>
      <section class="card"><h2>القواعد الحالية للتحدي</h2>${rulesCard(cfgOf(currentWeek(T())))}</section>`;
  }
  function bindSetup() {
    const cp = async (txt, ok) => { try { await navigator.clipboard.writeText(txt); toast(ok); } catch { toast('انسخه يدويًا'); } };
    const a = $('#cpr'), b = $('#cpl');
    if (a) a.onclick = () => cp(RULES, '✅ نُسخت القواعد');
    if (b) b.onclick = () => cp(location.href.split('?')[0].split('#')[0], '✅ نُسخ الرابط');
  }

  return () => unsub.forEach((u) => u && u());
}
