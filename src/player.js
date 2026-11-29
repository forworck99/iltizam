// واجهة المتسابق: بسيطة، يسجّل يومه بالأزرار ويرى نقاطه فورًا وبدقة
import { esc, N, add, dm, dn, deadline, ymdTZ, fmtClock } from './util.js';
import { withDefaults, weekDays, weekSummary, score, LV } from './stats.js';
import { $, $$, toast, errMsg, slider, bindSlider, rulesCard, resultsCard } from './ui.js';

const taskPts = (t, x) => Math.floor(Math.max(0, +x || 0) / (+t.per || 1)) * (+t.pts || 0);
const taskLv = (t, x) => (x >= +t.full ? 3 : x >= +t.mid ? 2 : x >= +t.min ? 1 : 0);
const hizb = (n) => {
  n = Math.max(0, Math.floor(+n || 0)); if (!n) return '';
  const h = Math.floor(n / 8), r = n % 8;
  const rt = { 2: 'ربع', 4: 'نصف', 6: 'ثلاثة أرباع' }[r] || (r === 1 ? 'ثمن' : r ? `${r} أثمان` : '');
  return 'يساوي ' + [h ? `${h} حزب` : '', h ? rt : (rt ? rt + ' حزب' : '')].filter(Boolean).join(' و');
};

export function startPlayer(store, user, main) {
  const st = { cfg: null, me: undefined, events: [], exc: {}, results: [], selD: null, draft: null, loaded: 0, saved: null };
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
    if (!st.me) return renderName();
    const now = Date.now(), td = ymdTZ(now);
    const days = weekDays(c).filter((d) => d <= td);
    const r = weekSummary(st.events, st.exc, c, now);
    if (!days.length) {
      main.innerHTML = `<section class="card"><h2>أهلًا ${esc(st.me.name)}</h2><p>يبدأ التحدي ${esc(dn(c.weekStart))} ${N(dm(c.weekStart))}.</p></section>${more(c)}`;
      return bindMore();
    }
    const byDate = {}; for (const x of r.rows) byDate[x.d] = x;
    const y = add(td, -1);
    if (!st.selD || !days.includes(st.selD)) {
      st.selD = days.includes(y) && !byDate[y].logged ? y : td;
      st.draft = null;
    }
    const info = byDate[st.selD];
    const locked = info.logged && !info.late && now > deadline(st.selD);
    if (!st.draft) st.draft = Object.assign({}, (info.used && info.used.v) || {});
    const lateNow = now > deadline(st.selD);
    const older = days.filter((d) => d !== td && d !== y).reverse();
    const dayBtn = (d, label) => `<button class="${d === st.selD ? 'on' : ''}" data-day="${d}"><b>${label}</b><span>${esc(dn(d))} ${N(dm(d))}</span>${byDate[d].logged ? '<i>✓</i>' : ''}</button>`;

    main.innerHTML = `
    <section class="card hero">
      <p class="hello">أهلًا <b>${esc(st.me.name)}</b>، سجّل يومك:</p>
      <div class="days">${dayBtn(td, 'اليوم')}${days.includes(y) ? dayBtn(y, 'أمس') : ''}</div>
      ${older.length ? `<select id="od" aria-label="يوم سابق"><option value="">يوم سابق من هذا الأسبوع…</option>${older.map((d) => `<option value="${d}" ${d === st.selD ? 'selected' : ''}>${dn(d)} ${dm(d)}${byDate[d].logged ? ' ✓' : ''}</option>`).join('')}</select>` : ''}
      ${locked ? '<p class="lock">🔒 انتهت مهلة هذا اليوم، فلا يمكن تعديله.</p>' : lateNow ? '<p class="warn">⚠ مرّت مهلة هذا اليوم، فسيُسجَّل متأخرًا.</p>' : ''}
      <div id="tasks">${c.tasks.map((t) => taskBox(t, st.draft[t.id], locked)).join('')}</div>
      <div class="total" id="tot"></div>
      ${locked ? '' : slider('sv', info.logged ? 'اسحب لحفظ التعديل' : 'اسحب للحفظ')}
      <p class="note center">${locked ? '' : 'المهلة: قبل فجر ' + esc(dn(add(st.selD, 2))) + ' ' + N(fmtClock(deadline(st.selD)))}</p>
    </section>
    ${st.saved ? savedCard(c) : ''}
    <section class="card"><h2>أسبوعي</h2>
      <div class="wk"><div><b class="n">${r.total}</b><span>نقطة هذا الأسبوع</span></div><div class="${r.fines ? 'bad' : ''}"><b class="n">${r.fines}</b><span>غرامات</span></div></div>
      <div class="strip">${weekDays(c).map((d) => { const x = byDate[d]; const cls = !x ? 'fut' : x.ex ? 'ex' : x.logged ? 'l' + x.s.l : x.pending ? 'pend' : 'miss'; return `<div class="${cls}" title="${esc(dn(d))}"><span>${esc(dn(d).replace(/^ال/, ''))}</span><b class="n">${x && x.logged ? x.s.total : '–'}</b></div>`; }).join('')}</div>
      <div class="legend"><span class="l3">كامل</span><span class="l2">متوسط</span><span class="l1">أدنى</span><span class="miss">ناقص</span></div>
      <p class="note">نقاط المتسابق الآخر مخفية حتى تُعلن النتائج.</p>
    </section>
    ${more(c)}`;

    const upd = () => {
      for (const t of c.tasks) {
        const box = main.querySelector(`[data-box="${String(t.id).replace(/["\\]/g, "")}"]`); if (!box) continue;
        const x = Math.max(0, Math.floor(+st.draft[t.id] || 0)), l = taskLv(t, x);
        box.querySelector('.tp').innerHTML = `${N(taskPts(t, x))} نقطة`;
        box.querySelector('.bar i').style.width = Math.min(100, (x / (+t.full || 1)) * 100) + '%';
        box.querySelector('.bar').className = 'bar b' + l;
        box.querySelector('.hz').textContent = t.unit === 'ثمن' ? hizb(x) : '';
        for (const ch of box.querySelectorAll('[data-set]')) ch.classList.toggle('on', +ch.dataset.v === x);
      }
      const s = score(st.draft, c);
      $('#tot').innerHTML = `<div><span class="pill l${s.l}">${LV[s.l]}</span><span class="note">${s.bonus ? 'مع مكافأة ' + N(s.bonus) : s.l === 0 ? 'لم تبلغ الحد الأدنى بعد' : 'بلا مكافأة'}</span></div><div><b class="n">${s.total}</b> نقطة</div>`;
    };
    upd();

    for (const b of $$('[data-day]', main)) b.onclick = () => { st.selD = b.dataset.day; st.draft = null; st.saved = null; render(); };
    const od = $('#od'); if (od) od.onchange = () => { if (od.value) { st.selD = od.value; st.draft = null; st.saved = null; render(); } };
    for (const box of $$('[data-box]', main)) {
      const id = box.dataset.box, inp = box.querySelector('input'), t = c.tasks.find((k) => k.id === id);
      const set = (v) => { v = Math.max(0, Math.min(9999, Math.floor(+v || 0))); st.draft[id] = v; inp.value = v; upd(); };
      box.querySelector('.minus').onclick = () => set((+st.draft[id] || 0) - 1);
      box.querySelector('.plus').onclick = () => set((+st.draft[id] || 0) + 1);
      for (const ch of box.querySelectorAll('[data-set]')) ch.onclick = () => set(t[ch.dataset.set]);
      inp.oninput = () => { st.draft[id] = inp.value === '' ? '' : Math.max(0, Math.floor(+inp.value || 0)); upd(); };
      inp.onfocus = () => inp.select();
    }
    bindSlider($('#sv'), async () => {
      const v = {}; for (const t of c.tasks) v[t.id] = Math.max(0, Math.floor(+st.draft[t.id] || 0));
      if (info.used && c.tasks.every((t) => (+info.used.v[t.id] || 0) === v[t.id])) { toast('لم يتغير شيء'); return; }
      try { await store.addLog(user.uid, st.selD, v); st.saved = { d: st.selD, v }; toast('✅ تم الحفظ'); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      catch (e) { toast(errMsg(e)); }
    });
    bindMore();
  }

  function taskBox(t, val, locked) {
    const v = val ?? '';
    return `<div class="tk" data-box="${esc(t.id)}">
      <div class="tk-h"><b>${esc(t.name)}</b><span class="tp"></span></div>
      <div class="stp"><button class="minus" ${locked ? 'disabled' : ''} aria-label="إنقاص">−</button>
        <label><input type="number" inputmode="numeric" min="0" step="1" value="${esc(v)}" placeholder="0" ${locked ? 'disabled' : ''} aria-label="${esc(t.name)}"><span>${esc(t.unit)}</span><small class="hz"></small></label>
        <button class="plus" ${locked ? 'disabled' : ''} aria-label="زيادة">+</button></div>
      <div class="bar"><i></i></div>
      <div class="chips">${[['min', 'الأدنى'], ['mid', 'المتوسط'], ['full', 'الكامل']].map(([k, l]) => `<button data-set="${k}" data-v="${+t[k]}" ${locked ? 'disabled' : ''}>${l} ${N(t[k])}</button>`).join('')}</div>
      <p class="note">${N(t.pts)} ${+t.pts === 1 ? 'نقطة' : 'نقاط'} لكل ${+t.per === 1 ? '' : N(t.per) + ' '}${esc(t.unit)}</p>
    </div>`;
  }

  function savedCard(c) {
    const sv = st.saved, s = score(sv.v, c);
    return `<section class="card done"><h2>✅ حُفظ يوم ${esc(dn(sv.d))} ${N(dm(sv.d))}</h2>
      <table><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}</td><td class="num">${N(sv.v[t.id])} ${esc(t.unit)}</td><td class="num">${N(taskPts(t, sv.v[t.id]))} نقطة</td></tr>`).join('')}
      <tr><td>مكافأة ${esc(LV[s.l])}</td><td></td><td class="num">${N(s.bonus)} نقطة</td></tr>
      <tr class="sum"><td>المجموع</td><td></td><td class="num">${N(s.total)} نقطة</td></tr></tbody></table></section>`;
  }

  function more(c) {
    return `<details class="card"><summary><h2>النتائج</h2></summary>${resultsCard(st.results).replace(/^<section class="card"><h2>النتائج<\/h2>/, '').replace(/<\/section>$/, '')}</details>
    <details class="card"><summary><h2>القواعد</h2></summary>${rulesCard(c).replace(/^<section class="card"><h2>[^<]*<\/h2>/, '').replace(/<\/section>$/, '')}</details>`;
  }
  function bindMore() {}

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
