// لوحة تحكم المشرف: ترى كل شيء، وتعلن النتائج، وتعدّل التحدي كل أسبوع
import { esc, N, add, dm, dn } from './util.js';
import { withDefaults, weekSummary } from './stats.js';
import { $, $$, toast, errMsg, weekTable, rulesCard, resultsCard } from './ui.js';
import RULES from '../firestore.rules';

export function startAdmin(store, user, main, tabsEl, projectId) {
  const st = { cfg: null, users: [], events: [], excs: {}, results: [], tab: 'panel', edit: null, loaded: 0 };
  const unsub = [];
  const ready = () => { if (st.loaded >= 4) render(); };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p><p class="note">إذا كانت هذه أول مرة، فانشر قواعد الأمان من تبويب «الإعداد».</p></section>`; st.tab = 'setup'; renderTabs(); };

  unsub.push(store.watchConfig(once((c) => (st.cfg = c)), fail));
  unsub.push(store.watchUsers(once((u) => (st.users = u)), fail));
  unsub.push(store.watchAllEvents(once((e) => (st.events = e)), fail));
  unsub.push(store.watchResults(once((r) => (st.results = r)), fail));
  unsub.push(store.watchExcuses((x) => { st.excs = x; ready(); }, () => {}));

  function players() {
    const c = withDefaults(st.cfg);
    return st.users.filter((u) => u.email !== user.email).map((u) => ({
      id: u.id, name: u.name || u.email || 'بلا اسم', out: !!u.out,
      r: weekSummary(st.events.filter((e) => e.uid === u.id), st.excs[u.id], c),
    }));
  }

  function renderTabs() {
    const T = [['panel', 'لوحة التحكم'], ['set', 'الإعدادات'], ['rules', 'القواعد'], ['setup', 'الإعداد']];
    tabsEl.hidden = false;
    tabsEl.innerHTML = T.map(([k, l]) => `<button class="${st.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    for (const b of $$('[data-tab]', tabsEl)) b.onclick = () => { st.tab = b.dataset.tab; st.edit = null; renderTabs(); render(true); };
  }
  renderTabs();

  function render(force) {
    if (st.tab === 'set') { if (force || !$('#ss')) renderSettings(); return; }
    if (st.tab === 'rules') { main.innerHTML = rulesCard(withDefaults(st.cfg)); return; }
    if (st.tab === 'setup') return renderSetup();
    renderPanel();
  }

  function renderPanel() {
    const c = withDefaults(st.cfg), ps = players(), act = ps.filter((p) => !p.out);
    main.innerHTML = `<section class="card hero"><h2>المتسابقون هذا الأسبوع</h2>
      ${ps.length ? `<table><thead><tr><th>الاسم</th><th class="num">النقاط</th><th class="num">كامل</th><th class="num">متوسط</th><th class="num">غرامات</th></tr></thead><tbody>${ps.map((p) => `<tr class="${p.out ? 'out' : ''}"><td>${esc(p.name)}</td><td class="num">${N(p.r.total)}</td><td class="num">${N(p.r.lv[3])}</td><td class="num">${N(p.r.lv[2])}</td><td class="num fine">${N(p.r.fines)}</td></tr>`).join('')}</tbody></table>`
      : '<p class="note">لم يسجّل أحد بعد. أرسل رابط التطبيق للمتسابقَين ليُنشئا حسابيهما.</p>'}
      ${ps.map((p) => `<details><summary>تفاصيل ${esc(p.name)}${p.out ? ' (مستبعد)' : ''}</summary>${weekTable(p.r, { admin: true, uid: p.id })}
        <button class="ghost sm" data-out="${esc(p.id)}" data-v="${p.out ? '0' : '1'}">${p.out ? 'إعادته إلى التحدي' : 'استبعاده من النتائج'}</button></details>`).join('')}
      <div class="row" style="margin-top:14px"><button id="pub" ${act.length ? '' : 'disabled'}>إعلان نتائج الأسبوع</button><button class="ghost" id="nx">بدء الأسبوع التالي</button></div>
      <p class="note">الأسبوع: ${esc(dn(c.weekStart))} ${N(dm(c.weekStart))} إلى ${esc(dn(add(c.weekStart, 6)))} ${N(dm(add(c.weekStart, 6)))}. الإعلان يُظهر النتائج للمتسابقَين، ويمكن إعادته بعد أي تعديل.</p>
    </section>${resultsCard(st.results)}`;

    for (const b of $$('[data-exc]', main)) b.onclick = async () => {
      const uid = b.dataset.exc, d = b.dataset.d, cur = Object.assign({}, st.excs[uid] || {});
      if (cur[d]) delete cur[d]; else cur[d] = true;
      b.disabled = true; try { await store.setExcuses(uid, cur); } catch (e) { toast(errMsg(e)); b.disabled = false; }
    };
    for (const b of $$('[data-out]', main)) b.onclick = async () => {
      try { await store.setUserFlag(b.dataset.out, { out: b.dataset.v === '1' }); } catch (e) { toast(errMsg(e)); }
    };
    $('#pub').onclick = async () => {
      const rows = act.map((p) => ({ name: p.name, total: p.r.total, full: p.r.lv[3], mid: p.r.lv[2], min: p.r.lv[1], fines: p.r.fines, late: p.r.lateN, below: p.r.belowN })).sort((a, b) => b.total - a.total);
      const winner = rows.length > 1 && rows[0].total === rows[1].total ? 'تعادل' : rows[0].name;
      const pot = rows.reduce((a, x) => a + (+c.bet || 0) + x.fines, 0);
      try { await store.publishResult(c.weekStart, { week: c.weekStart, rows, winner, pot, at: Date.now() }); toast('✅ أُعلنت النتائج'); } catch (e) { toast(errMsg(e)); }
    };
    $('#nx').onclick = async () => {
      if ($('#nx').dataset.sure !== '1') { $('#nx').dataset.sure = '1'; $('#nx').textContent = 'اضغط مرة أخرى للتأكيد'; return; }
      try { await store.saveConfig(Object.assign({}, c, { weekStart: add(c.weekStart, 7) })); toast('✅ بدأ الأسبوع التالي'); } catch (e) { toast(errMsg(e)); }
    };
  }

  function renderSettings() {
    if (!st.edit) st.edit = JSON.parse(JSON.stringify(withDefaults(st.cfg)));
    const c = st.edit;
    const f = (k, l, t = 'number') => `<div><label for="s_${k}">${l}</label><input id="s_${k}" data-k="${k}" type="${t}" value="${esc(c[k])}"></div>`;
    main.innerHTML = `<section class="card"><h2>الإعدادات</h2>${f('title', 'اسم التحدي', 'text')}${f('weekStart', 'بداية الأسبوع', 'date')}
      <div class="grid3">${f('bonusMid', 'مكافأة المتوسط')}${f('bonusFull', 'مكافأة الكامل')}${f('bet', 'الرهان لكل واحد')}${f('penMin', 'غرامة الأدنى')}${f('penLate', 'غرامة التأخر')}</div>
      <h2 class="mt">المهام</h2>
      ${c.tasks.map((t, i) => `<div class="tasked"><div class="row"><input data-i="${i}" data-f="name" value="${esc(t.name)}" aria-label="اسم المهمة" class="grow">
        <select data-i="${i}" data-f="unit" aria-label="الوحدة" class="unit">${['دقيقة', 'ثمن', 'صفحة', 'مرة'].map((u) => `<option ${u === t.unit ? 'selected' : ''}>${u}</option>`).join('')}</select>
        <button class="ghost sm" data-del="${i}">حذف</button></div>
        <div class="grid3">${[['min', 'الأدنى'], ['mid', 'المتوسط'], ['full', 'الكامل'], ['per', 'لكل كم'], ['pts', 'نقاط']].map(([k, l]) => `<div><label>${l}</label><input type="number" min="0" data-i="${i}" data-f="${k}" value="${esc(t[k])}"></div>`).join('')}</div></div>`).join('')}
      <div class="row"><button class="ghost" id="at">إضافة مهمة</button><button id="ss">حفظ الإعدادات</button><button class="ghost" id="sr">تراجع</button></div>
      <p class="note">مثال: «لكل كم» ${N(2)} و«نقاط» ${N(1)} تعني نقطة لكل دقيقتين.</p></section>`;
    for (const i of $$('[data-k]', main)) i.oninput = () => { c[i.dataset.k] = i.type === 'number' ? +i.value : i.value; };
    for (const i of $$('[data-f]', main)) i.oninput = i.onchange = () => { c.tasks[+i.dataset.i][i.dataset.f] = i.type === 'number' ? +i.value : i.value; };
    for (const b of $$('[data-del]', main)) b.onclick = () => { c.tasks.splice(+b.dataset.del, 1); renderSettings(); };
    $('#at').onclick = () => { c.tasks.push({ id: 't' + Date.now().toString(36), name: 'مهمة جديدة', unit: 'دقيقة', min: 1, mid: 5, full: 10, per: 1, pts: 1 }); renderSettings(); };
    $('#sr').onclick = () => { st.edit = null; renderSettings(); };
    $('#ss').onclick = async () => {
      if (!c.weekStart) return toast('اختر بداية الأسبوع');
      if (!c.tasks.every((t) => t.name && +t.per > 0 && +t.min <= +t.mid && +t.mid <= +t.full)) return toast('تأكد أن الأدنى أصغر من المتوسط والمتوسط أصغر من الكامل');
      try { await store.saveConfig(JSON.parse(JSON.stringify(c))); toast('✅ حُفظت الإعدادات'); } catch (e) { toast(errMsg(e)); }
    };
  }

  function renderSetup() {
    const url = `https://console.firebase.google.com/project/${encodeURIComponent(projectId || '')}/firestore/databases/-default-/rules`;
    main.innerHTML = `<section class="card"><h2>قواعد الأمان</h2>
      <p>انسخ القواعد، ثم الصقها في صفحة القواعد في Firebase واضغط <b>Publish</b>.</p>
      <div class="row"><button id="cp">نسخ القواعد</button><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">فتح صفحة القواعد</a></div>
      <pre class="code">${esc(RULES)}</pre></section>
      <section class="card"><h2>رابط المتسابقين</h2><p>أرسل لهما هذا الرابط ليُنشئ كل واحد حسابه:</p><p><a href="${esc(location.href.split('#')[0])}">${esc(location.href.split('#')[0])}</a></p>
      <p class="note">على الآيفون: افتحه في Safari، ثم «مشاركة» ← «إضافة إلى الشاشة الرئيسية».</p></section>`;
    $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(RULES); toast('✅ نُسخت القواعد'); } catch { toast('انسخها يدويًا من المربع'); } };
  }

  return () => unsub.forEach((u) => u && u());
}
