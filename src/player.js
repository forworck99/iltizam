// واجهة المتسابق: يسجّل يومه ويرى نقاطه هو فقط
import { esc, N, add, dm, dn, deadline, ymdTZ } from './util.js';
import { withDefaults, weekDays, weekSummary, score, LV } from './stats.js';
import { $, $$, toast, errMsg, slider, bindSlider, weekTable, rulesCard, resultsCard } from './ui.js';

export function startPlayer(store, user, main) {
  const st = { cfg: null, me: undefined, events: [], exc: {}, results: [], selD: null, draft: null, loaded: 0 };
  const unsub = [];
  const ready = () => { if (st.loaded >= 4) render(); };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p></section>`; };

  unsub.push(store.watchConfig(once((c) => (st.cfg = c)), fail));
  unsub.push(store.watchMe(user.uid, once((m) => (st.me = m)), fail));
  unsub.push(store.watchMyEvents(user.uid, once((e) => (st.events = e)), fail));
  unsub.push(store.watchMyExcuses(user.uid, once((x) => (st.exc = x)), fail));
  unsub.push(store.watchResults((r) => { st.results = r; ready(); }, () => {}));

  function render() {
    const c = withDefaults(st.cfg);
    if (!st.me) return renderName(c);
    const now = Date.now(), td = ymdTZ(now);
    const days = weekDays(c).filter((d) => d <= td);
    const r = weekSummary(st.events, st.exc, c, now);
    if (!days.length) {
      main.innerHTML = `<section class="card"><h2>أهلًا ${esc(st.me.name)}</h2><p>يبدأ الأسبوع ${esc(dn(c.weekStart))} ${N(dm(c.weekStart))}.</p></section>${resultsCard(st.results)}${rulesCard(c)}`;
      return;
    }
    const byDate = {}; for (const x of r.rows) byDate[x.d] = x;
    if (!st.selD || !days.includes(st.selD)) {
      const y = add(td, -1);
      st.selD = days.includes(y) && !byDate[y].logged && now < deadline(y) ? y : td;
      st.draft = null;
    }
    const info = byDate[st.selD];
    const locked = info.logged && !info.late && now > deadline(st.selD);
    if (!st.draft) st.draft = Object.assign({}, (info.used && info.used.v) || {});
    const s = score(st.draft, c);
    const lateNow = now > deadline(st.selD);

    main.innerHTML = `
    <section class="card hero">
      <div class="row between"><h2>تسجيل يوم</h2><span class="note">${esc(st.me.name)}</span></div>
      <label for="ds">اليوم</label>
      <select id="ds">${days.slice().reverse().map((d) => `<option value="${d}" ${d === st.selD ? 'selected' : ''}>${dn(d)} ${dm(d)}${byDate[d].logged ? ' ✓' : ''}</option>`).join('')}</select>
      ${c.tasks.map((t) => `<div class="task"><div><b>${esc(t.name)}</b><small>بال${esc(t.unit)} · الأدنى ${N(t.min)} · المتوسط ${N(t.mid)} · الكامل ${N(t.full)}</small></div>
        <input type="number" inputmode="numeric" min="0" step="1" data-t="${esc(t.id)}" value="${esc(st.draft[t.id] ?? '')}" ${locked ? 'disabled' : ''} aria-label="${esc(t.name)}"></div>`).join('')}
      <div class="big"><span><span class="pill l${s.l}" id="pl">${LV[s.l]}</span><br><span class="note" id="pb">مكافأة ${N(s.bonus)}</span></span><span><span class="n" id="pt">${s.total}</span> نقطة</span></div>
      ${locked ? '<p class="note">انتهت مهلة هذا اليوم، فلا يمكن تعديله.</p>' : `${slider('sv', info.logged ? 'اسحب للتحديث' : 'اسحب للحفظ')}
      <p class="note">${lateNow ? '⚠ مرّت مهلة هذا اليوم، فسيُسجَّل متأخرًا.' : 'المهلة: قبل نهاية ' + esc(dn(add(st.selD, 1)))}${info.edits ? ` · عُدّل ${N(info.edits)} مرة` : ''}</p>`}
    </section>
    <section class="card"><h2>أسبوعي</h2>
      <div class="stats"><div><b class="n">${r.total}</b><span>نقاطي</span></div><div><b class="n">${r.lv[3]}</b><span>أيام كاملة</span></div><div><b class="n fine">${r.fines}</b><span>غراماتي بالدولار</span></div></div>
      ${weekTable(r)}
      <p class="note">نقاط المتسابق الآخر مخفية حتى يعلن المشرف النتائج.</p>
    </section>
    ${resultsCard(st.results)}${rulesCard(c)}`;

    $('#ds').onchange = (e) => { st.selD = e.target.value; st.draft = null; render(); };
    for (const i of $$('[data-t]', main)) i.oninput = () => {
      st.draft[i.dataset.t] = i.value === '' ? '' : Math.max(0, Math.floor(+i.value || 0));
      const s2 = score(st.draft, c);
      $('#pt').textContent = s2.total; $('#pl').textContent = LV[s2.l]; $('#pl').className = 'pill l' + s2.l; $('#pb').innerHTML = 'مكافأة ' + N(s2.bonus);
    };
    bindSlider($('#sv'), async () => {
      const v = {}; for (const t of c.tasks) v[t.id] = Math.max(0, Math.floor(+st.draft[t.id] || 0));
      const same = info.used && c.tasks.every((t) => (+info.used.v[t.id] || 0) === v[t.id]);
      if (same) { toast('لم يتغير شيء'); return; }
      try { await store.addLog(user.uid, st.selD, v); toast('✅ تم الحفظ'); } catch (e) { toast(errMsg(e)); }
    });
  }

  function renderName() {
    main.innerHTML = `<section class="card"><h2>اسمك في التحدي</h2><label for="nm">الاسم</label><input id="nm" maxlength="40" autocomplete="nickname"><div class="row" style="margin-top:12px"><button id="nb">حفظ</button></div></section>`;
    $('#nb').onclick = async () => {
      const n = $('#nm').value.trim(); if (!n) return toast('اكتب اسمك');
      try { await store.createMe(user.uid, n, user.email); } catch (e) { toast(errMsg(e)); }
    };
  }

  const tick = setInterval(() => { if (!document.activeElement || !document.activeElement.matches('input,select')) ready(); }, 60000);
  return () => { unsub.forEach((u) => u && u()); clearInterval(tick); };
}
