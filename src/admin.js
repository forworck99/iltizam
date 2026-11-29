// لوحة تحكم المشرف: ترى كل شيء، وتعلن النتائج، وتعدّل التحدي كل أسبوع
import { esc, N, add, dm, dn, ymdTZ } from './util.js';
import { withDefaults, cfgForWeek, currentWeek, allWeeks, weekDays, weekSummary, pick, LV } from './stats.js';
import { $, $$, toast, errMsg, twoStep, lvClass, levelPill, dayLog, rulesCard, resultsList, weekLabel, dayLabel } from './ui.js';
import RULES from '../firestore.rules';

export function startAdmin(store, user, main, tabsEl, projectId) {
  const st = { cfg: null, cfgExists: false, users: [], events: [], excs: {}, results: [], weeks: {}, tab: 'panel', week: null, open: null, edit: null, editWeek: null, loaded: 0, ensured: false };
  const unsub = [];
  const ready = () => { if (st.loaded >= 5) { ensure(); render(); } };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { st.tab = 'setup'; renderTabs(); main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p><p class="note">إذا ظهر هذا بعد تحديث، فانشر قواعد الأمان الجديدة من تبويب «الإعداد».</p></section>` + setupHtml(); bindSetup(); };

  unsub.push(store.watchConfig(once((c) => { st.cfg = c; st.cfgExists = !!c; }), fail));
  unsub.push(store.watchUsers(once((u) => (st.users = u)), fail));
  unsub.push(store.watchAllEvents(once((e) => (st.events = e)), fail));
  unsub.push(store.watchResults(once((r) => (st.results = r)), fail));
  unsub.push(store.watchWeeks(once((w) => (st.weeks = w)), fail));
  unsub.push(store.watchExcuses((x) => { st.excs = x; if (st.loaded >= 5) render(); }, () => {}));

  const T = () => withDefaults(st.cfg);
  const cfgOf = (ws) => cfgForWeek(ws, st.cfg, st.weeks);

  // يحفظ إعدادات كل أسبوع مضى أو جارٍ، حتى لا يغيّر تعديلٌ لاحق نتائجه
  async function ensure() {
    if (st.ensured) return; st.ensured = true;
    try {
      const t = T();
      if (!st.cfgExists) await store.saveConfig(JSON.parse(JSON.stringify(t)));
      for (const w of allWeeks(t, st.weeks)) if (!st.weeks[w.weekStart]) await store.saveWeek(w.weekStart, pick(t));
      // الإعلان التلقائي للأسابيع المنتهية
      if (t.autoPublish) for (const w of allWeeks(t, st.weeks)) {
        if (add(w.weekStart, 6) < ymdTZ() && !st.results.some((r) => r.week === w.weekStart)) await publish(w.weekStart, true);
      }
    } catch (e) { console.warn(e); }
  }

  function players(ws) {
    const c = cfgOf(ws);
    return st.users.filter((u) => (u.email || '').toLowerCase() !== (user.email || '').toLowerCase()).map((u) => ({
      id: u.id, name: u.name || u.email || 'بلا اسم', email: u.email || '', out: !!u.out,
      r: weekSummary(st.events.filter((e) => e.uid === u.id), st.excs[u.id], c),
    }));
  }

  async function publish(ws, auto) {
    const c = cfgOf(ws);
    const rows = players(ws).filter((p) => !p.out).map((p) => ({ name: p.name, total: p.r.total, full: p.r.lv[3], mid: p.r.lv[2], min: p.r.lv[1], fines: p.r.fines, late: p.r.lateN, below: p.r.belowN })).sort((a, b) => b.total - a.total);
    if (!rows.length) return;
    const winner = rows.length > 1 && rows[0].total === rows[1].total ? 'تعادل' : rows[0].name;
    const pot = rows.reduce((a, x) => a + (+c.bet || 0) + x.fines, 0);
    await store.publishResult(ws, { week: ws, rows, winner, pot, at: Date.now(), auto: !!auto, cfg: pick(c) });
    if (auto) toast('أُعلنت نتائج أسبوع ' + dm(ws) + ' تلقائيًا');
  }

  function renderTabs() {
    const TABS = [['panel', 'لوحة التحكم'], ['set', 'الإعدادات'], ['people', 'المتسابقون'], ['archive', 'الأرشيف'], ['setup', 'الإعداد']];
    tabsEl.hidden = false;
    tabsEl.innerHTML = TABS.map(([k, l]) => `<button class="${st.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    for (const b of $$('[data-tab]', tabsEl)) b.onclick = () => { st.tab = b.dataset.tab; st.edit = null; renderTabs(); render(true); };
  }
  renderTabs();

  function render(force) {
    if (st.loaded < 5) return;
    if (st.tab === 'set') { if (force || !$('#ss')) renderSettings(); return; }
    if (st.tab === 'people') { if (force || !$('.ppl')) renderPeople(); return; }
    if (st.tab === 'archive') return renderArchive();
    if (st.tab === 'setup') { main.innerHTML = setupHtml(); return bindSetup(); }
    renderPanel();
  }

  // ── لوحة التحكم ──
  function renderPanel() {
    const t = T(), cur = currentWeek(t), weeks = allWeeks(t, st.weeks).map((w) => w.weekStart);
    if (!st.week || !weeks.includes(st.week)) st.week = cur;
    const ws = st.week, c = cfgOf(ws), ps = players(ws), act = ps.filter((p) => !p.out), today = ymdTZ();
    const res = st.results.find((r) => r.week === ws), ended = add(ws, 6) < today, i = weeks.indexOf(ws);
    const cells = (p) => weekDays(c).map((d) => { const x = p.r.rows.find((k) => k.d === d); return `<td><button class="cell ${lvClass(x)} ${st.open === p.id + '|' + d ? 'sel' : ''}" ${x ? `data-open="${esc(p.id)}" data-d="${d}"` : 'disabled'}>${x && x.logged ? N(x.s.total) : x && x.ex ? 'عذر' : '–'}${x && x.flags.length ? '<i>⚠️</i>' : ''}${x && x.late ? '<i>⏰</i>' : ''}</button></td>`; }).join('');
    let detail = '';
    if (st.open) {
      const [pid, d] = st.open.split('|'), p = ps.find((k) => k.id === pid), x = p && p.r.rows.find((k) => k.d === d);
      if (p && x) detail = `<div class="detail"><div class="row between"><b>${esc(p.name)} · ${dayLabel(d)}</b>${levelPill(x)}</div>
        <p class="note">النقاط ${N(x.s.total)} · المكافأة ${N(x.s.bonus)}${x.fines ? ` · <span class="fine">غرامة ${N(x.fines)}</span>` : ''}${x.late ? ' · سُجِّل متأخرًا' : ''}${x.ignored ? ' · تعديل بعد المهلة لم يُحتسب' : ''}</p>
        ${x.flags.length ? `<p class="warn">⚠️ قيم غير معتادة في: ${esc(x.flags.join('، '))}</p>` : ''}
        ${dayLog(x, c)}
        <button class="ghost sm" data-exc="${esc(p.id)}" data-d="${d}">${x.ex ? 'إلغاء العذر' : 'جعله يوم عذر'}</button></div>`;
    }
    main.innerHTML = `<section class="card hero">
      <div class="wnav"><button class="ghost sm" id="wp" ${i > 0 ? '' : 'disabled'} aria-label="الأسبوع السابق">›</button><h2>أسبوع ${weekLabel(ws)}${ws === cur ? ' <span class="pill l2">الحالي</span>' : ''}</h2><button class="ghost sm" id="wn" ${i < weeks.length - 1 ? '' : 'disabled'} aria-label="الأسبوع التالي">‹</button></div>
      ${ps.length ? `<div class="scroll"><table class="matrix"><thead><tr><th>المتسابق</th>${weekDays(c).map((d) => `<th class="num">${esc(dn(d).replace(/^ال/, '').slice(0, 3))}<br>${N(dm(d))}</th>`).join('')}<th class="num">المجموع</th></tr></thead><tbody>
        ${ps.map((p) => `<tr class="${p.out ? 'out' : ''}"><td>${esc(p.name)}</td>${cells(p)}<td class="num"><b>${N(p.r.total)}</b>${p.r.fines ? `<br><span class="fine">${N(p.r.fines)}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>
        <div class="legend"><span class="l3">كامل</span><span class="l2">متوسط</span><span class="l1">أدنى</span><span class="miss">ناقص</span><span>⏰ متأخر</span><span>⚠️ قيم غريبة</span></div>
        ${detail}` : '<p class="note">لم يسجّل أحد بعد. أرسل رابط التطبيق للمتسابقَين ليُنشئا حسابيهما.</p>'}
    </section>
    <section class="card"><h2>النتائج</h2>
      ${res ? `<p>✅ أُعلنت${res.auto ? ' تلقائيًا' : ''}. الفائز: <b>${esc(res.winner)}</b></p>` : `<p class="note">${ended ? 'انتهى الأسبوع ولم تُعلن نتائجه بعد.' : 'الأسبوع لم ينتهِ بعد. يمكنك الإعلان الآن أو انتظار نهايته.'}</p>`}
      ${act.length ? `<table><thead><tr><th>معاينة</th><th class="num">النقاط</th><th class="num">كامل</th><th class="num">غرامات</th></tr></thead><tbody>${act.slice().sort((a, b) => b.r.total - a.r.total).map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${N(p.r.total)}</td><td class="num">${N(p.r.lv[3])}</td><td class="num">${N(p.r.fines)}</td></tr>`).join('')}</tbody></table>` : ''}
      <div class="row mt"><button id="pub" ${act.length ? '' : 'disabled'}>${res ? 'إعادة إعلان النتائج' : 'إعلان النتائج'}</button><button class="ghost" id="csv" ${ps.length ? '' : 'disabled'}>تصدير CSV</button></div>
      <p class="note">${t.autoPublish ? '🔁 الإعلان التلقائي مفعّل: تُعلن النتائج عند أول فتح للوحة بعد نهاية الأسبوع.' : 'الإعلان يُظهر النتائج للمتسابقَين معًا.'}</p>
    </section>`;

    $('#wp').onclick = () => { st.week = weeks[i - 1]; st.open = null; renderPanel(); };
    $('#wn').onclick = () => { st.week = weeks[i + 1]; st.open = null; renderPanel(); };
    for (const b of $$('[data-open]', main)) b.onclick = () => { const k = b.dataset.open + '|' + b.dataset.d; st.open = st.open === k ? null : k; renderPanel(); };
    for (const b of $$('[data-exc]', main)) b.onclick = async () => {
      const uid = b.dataset.exc, d = b.dataset.d, cur2 = Object.assign({}, st.excs[uid] || {});
      if (cur2[d]) delete cur2[d]; else cur2[d] = true;
      b.disabled = true; try { await store.setExcuses(uid, cur2); toast('✅ حُفظ'); } catch (e) { toast(errMsg(e)); b.disabled = false; }
    };
    twoStep($('#pub'), 'اضغط مرة أخرى للإعلان', async () => { try { await publish(ws); toast('✅ أُعلنت النتائج'); } catch (e) { toast(errMsg(e)); } });
    $('#csv').onclick = () => exportCsv(ws, c, ps);
  }

  function exportCsv(ws, c, ps) {
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = ['الأسبوع', 'المتسابق', 'اليوم', ...c.tasks.map((t) => `${t.name} (${t.unit})`), 'المستوى', 'النقاط', 'المكافأة', 'متأخر', 'الغرامة', 'عذر', 'التعديلات'];
    const lines = [head.map(q).join(',')];
    for (const p of ps) for (const x of p.r.rows) lines.push([ws, p.name, x.d, ...c.tasks.map((t) => (x.used ? x.used.v[t.id] ?? 0 : '')), x.logged ? LV[x.s.l] : 'لم يُسجَّل', x.s.total, x.s.bonus, x.late ? 'نعم' : '', x.fines, x.ex ? 'نعم' : '', x.edits].map(q).join(','));
    const blob = new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `iltizam-${ws}.csv`;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast('✅ جُهّز الملف');
  }

  // ── الإعدادات ──
  function renderSettings() {
    const t = T(), cur = currentWeek(t), next = add(cur, 7);
    if (!st.editWeek) st.editWeek = cur;
    if (!st.edit) st.edit = JSON.parse(JSON.stringify(pick(cfgOf(st.editWeek))));
    const c = st.edit;
    const f = (k, l) => `<div><label for="s_${k}">${l}</label><input id="s_${k}" data-k="${k}" type="number" min="0" inputmode="numeric" value="${esc(c[k])}"></div>`;
    main.innerHTML = `<section class="card hero"><h2>إعدادات أسبوع</h2>
      <div class="seg"><button class="${st.editWeek === cur ? 'on' : ''}" data-ew="${cur}">هذا الأسبوع<br><small>${weekLabel(cur)}</small></button><button class="${st.editWeek === next ? 'on' : ''}" data-ew="${next}">الأسبوع القادم<br><small>${weekLabel(next)}</small></button></div>
      ${st.editWeek === cur ? '<p class="warn">⚠ تعديل هذا الأسبوع يعيد حساب أيامه التي مضت.</p>' : '<p class="note">يبدأ العمل بها من الأسبوع القادم، ولا تمسّ الأسبوع الحالي.</p>'}
      <label for="s_title">اسم التحدي</label><input id="s_title" data-k="title" data-t="text" value="${esc(c.title)}">
      <div class="grid3">${f('bonusMid', 'مكافأة المتوسط')}${f('bonusFull', 'مكافأة الكامل')}${f('bet', 'الرهان لكل واحد')}${f('penMin', 'غرامة الأدنى')}${f('penLate', 'غرامة التأخر')}</div>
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
        <label class="check"><input type="checkbox" id="g_auto" ${t.autoPublish ? 'checked' : ''}> إعلان النتائج تلقائيًا عند نهاية كل أسبوع</label>
        <div class="row mt"><button class="ghost" id="gs">حفظ الإعدادات العامة</button></div></section>`;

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
        // القالب يتبع أحدث أسبوع، فتأخذ الأسابيع التالية الإعدادات نفسها
        if (st.editWeek === next || !st.weeks[next]) await store.saveConfig(Object.assign({}, JSON.parse(JSON.stringify(T())), data));
        toast('✅ حُفظت إعدادات أسبوع ' + dm(st.editWeek));
      } catch (e) { toast(errMsg(e)); }
    });
    twoStep($('#gs'), 'اضغط مرة أخرى للحفظ', async () => {
      const a = $('#g_anchor').value; if (!a) return toast('اختر التاريخ');
      try { await store.saveConfig(Object.assign({}, JSON.parse(JSON.stringify(T())), { weekStart: a, autoPublish: $('#g_auto').checked })); st.ensured = false; toast('✅ حُفظت الإعدادات العامة'); } catch (e) { toast(errMsg(e)); }
    });
  }

  // ── المتسابقون ──
  function renderPeople() {
    const ps = players(currentWeek(T()));
    main.innerHTML = `<section class="card ppl"><h2>المتسابقون</h2>${ps.length ? ps.map((p) => `<div class="person ${p.out ? 'out' : ''}">
      <div class="row"><input class="grow" data-name="${esc(p.id)}" value="${esc(p.name)}" maxlength="40" aria-label="الاسم"><button class="ghost sm" data-ren="${esc(p.id)}">حفظ الاسم</button></div>
      <p class="note" dir="ltr">${esc(p.email)}</p>
      <button class="ghost sm" data-out="${esc(p.id)}" data-v="${p.out ? '0' : '1'}">${p.out ? 'إعادته إلى التحدي' : 'استبعاده من النتائج'}</button></div>`).join('') : '<p class="note">لا أحد بعد.</p>'}</section>`;
    for (const b of $$('[data-ren]', main)) b.onclick = async () => {
      const n = main.querySelector(`[data-name="${b.dataset.ren}"]`).value.trim(); if (!n) return toast('اكتب الاسم');
      try { await store.setUserFlag(b.dataset.ren, { name: n }); toast('✅ حُفظ'); } catch (e) { toast(errMsg(e)); }
    };
    for (const b of $$('[data-out]', main)) twoStep(b, 'اضغط مرة أخرى للتأكيد', async () => {
      try { await store.setUserFlag(b.dataset.out, { out: b.dataset.v === '1' }); renderPeople(); } catch (e) { toast(errMsg(e)); }
    });
  }

  function renderArchive() {
    main.innerHTML = `<section class="card"><h2>أرشيف النتائج</h2>${resultsList(st.results)}</section><section class="card"><h2>القواعد الحالية</h2>${rulesCard(cfgOf(currentWeek(T())))}</section>`;
  }

  function setupHtml() {
    const url = `https://console.firebase.google.com/project/${encodeURIComponent(projectId || '')}/firestore/databases/-default-/rules`;
    const link = location.href.split('?')[0].split('#')[0];
    return `<section class="card"><h2>قواعد الأمان</h2>
      <p>عند كل تحديث للقواعد: انسخها، ثم الصقها في صفحة القواعد في Firebase مكان القديمة، واضغط <b>Publish</b>.</p>
      <div class="row"><button id="cpr">نسخ القواعد</button><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">فتح صفحة القواعد</a></div>
      <details><summary>عرض القواعد</summary><pre class="code">${esc(RULES)}</pre></details></section>
      <section class="card"><h2>رابط المتسابقين</h2><p><a href="${esc(link)}">${esc(link)}</a></p><button class="ghost sm" id="cpl">نسخ الرابط</button>
      <p class="note">على الآيفون: يفتحانه في Safari، ثم «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية».</p></section>`;
  }
  function bindSetup() {
    const cp = async (txt, ok) => { try { await navigator.clipboard.writeText(txt); toast(ok); } catch { toast('انسخه يدويًا'); } };
    const a = $('#cpr'), b = $('#cpl');
    if (a) a.onclick = () => cp(RULES, '✅ نُسخت القواعد');
    if (b) b.onclick = () => cp(location.href.split('?')[0].split('#')[0], '✅ نُسخ الرابط');
  }

  return () => unsub.forEach((u) => u && u());
}
