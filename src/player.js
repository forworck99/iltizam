// واجهة المتسابق: بسيطة، يسجّل يومه بالأزرار ويرى نقاطه فورًا وبدقة
import { esc, N, add, dm, dn, deadline, ymdTZ, dayStart, fmtDur, weekStartOf } from './util.js';
import { withDefaults, cfgForWeek, currentWeek, weekDays, weekSummary, dayInfo, groupByDate, allWeeks, streak, score, LV } from './stats.js';
import { $, $$, toast, errMsg, slider, bindSlider, rulesCard, resultsList, lvClass, weekLabel, dayLabel } from './ui.js';

const taskPts = (t, x) => Math.floor(Math.max(0, +x || 0) / (+t.per || 1)) * (+t.pts || 0);
const taskLv = (t, x) => (x >= +t.full ? 3 : x >= +t.mid ? 2 : x >= +t.min ? 1 : 0);
export const hizb = (n) => {
  n = Math.max(0, Math.floor(+n || 0)); if (!n) return '';
  const h = Math.floor(n / 8), r = n % 8;
  const rt = { 2: 'ربع', 4: 'نصف', 6: 'ثلاثة أرباع' }[r] || (r === 1 ? 'ثمن' : r ? `${r} أثمان` : '');
  return 'يساوي ' + [h ? `${h} حزب` : '', h ? rt : (rt ? rt + ' حزب' : '')].filter(Boolean).join(' و');
};

export function startPlayer(store, user, main) {
  const st = { cfg: null, me: undefined, events: [], exc: {}, results: [], weeks: {}, selD: null, draft: null, loaded: 0, saved: null };
  const unsub = [];
  const ready = () => { if (st.loaded >= 4) render(); };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p><button id="rl">إعادة المحاولة</button></section>`; $('#rl').onclick = () => location.reload(); };

  unsub.push(store.watchConfig(once((c) => (st.cfg = c)), fail));
  unsub.push(store.watchMe(user.uid, once((m) => (st.me = m)), fail));
  unsub.push(store.watchMyEvents(user.uid, once((e) => (st.events = e)), fail));
  unsub.push(store.watchMyExcuses(user.uid, once((x) => (st.exc = x)), () => { st.exc = {}; st.loaded++; ready(); }));
  unsub.push(store.watchResults((r) => { st.results = r; ready(); }, () => {}));
  unsub.push(store.watchWeeks((w) => { st.weeks = w; ready(); }, () => {}));

  function render() {
    if (!st.me) return renderName();
    const T = withDefaults(st.cfg), now = Date.now(), td = ymdTZ(now);
    const cfgOf = (d) => cfgForWeek(weekStartOf(d, T.weekStart), T, st.weeks);

    // قبل بداية التحدي
    if (td < T.weekStart) {
      const left = dayStart(T.weekStart) - now;
      main.innerHTML = `<section class="card hero"><h2>أهلًا ${esc(st.me.name)}</h2>
        <p class="big-msg">يبدأ التحدي <b>${dayLabel(T.weekStart)}</b> الساعة <b>6 صباحًا</b></p>
        <p class="countdown">بعد <b>${esc(fmtDur(left))}</b></p>
        <p class="note">اليوم في التحدي يبدأ الساعة 6 صباحًا، فما تفعله قبلها يُحسب لليوم السابق.</p></section>
        ${more(cfgOf(T.weekStart))}`;
      return bindMore();
    }

    const cur = currentWeek(T, now), C = cfgOf(cur);
    const byDate = groupByDate(st.events);
    const info = (d) => dayInfo(d, byDate[d], st.exc[d], cfgOf(d), now, td);
    const y = add(td, -1);
    const recent = [td, y].filter((d) => d >= T.weekStart);
    const older = weekDays(C).filter((d) => d < y).reverse();
    if (!st.selD || !(recent.includes(st.selD) || older.includes(st.selD))) {
      st.selD = recent.includes(y) && !info(y).logged ? y : td;
      st.draft = null;
    }
    const sel = info(st.selD), sc = cfgOf(st.selD);
    const locked = sel.logged && !sel.late && now > deadline(st.selD);
    if (!st.draft) st.draft = Object.assign({}, (sel.used && sel.used.v) || {});
    const lateNow = now > deadline(st.selD);
    const r = weekSummary(st.events, st.exc, C, now);
    const rowOf = Object.fromEntries(r.rows.map((x) => [x.d, x]));
    const past = allWeeks(T, st.weeks, now).filter((w) => w.weekStart < cur).reverse().map((w) => weekSummary(st.events, st.exc, w, now));
    const prev = past[0];
    const stk = streak(st.events, st.exc, T, st.weeks, now);
    const pending = st.events.some((e) => e.pending);
    const dayBtn = (d, label) => `<button class="${d === st.selD ? 'on' : ''}" data-day="${d}"><b>${label}</b><span>${dayLabel(d)}</span>${info(d).logged ? '<i>✓</i>' : ''}</button>`;

    main.innerHTML = `
    ${pending ? '<div class="sync">⏳ حُفظ على جهازك، ويُرفع عند عودة الاتصال</div>' : ''}
    <section class="card hero">
      <p class="hello">أهلًا <b>${esc(st.me.name)}</b>، سجّل يومك:</p>
      <div class="days">${dayBtn(td, 'اليوم')}${recent.includes(y) ? dayBtn(y, 'أمس') : ''}</div>
      ${older.length ? `<select id="od" aria-label="يوم سابق"><option value="">يوم سابق من هذا الأسبوع…</option>${older.map((d) => `<option value="${d}" ${d === st.selD ? 'selected' : ''}>${dn(d)} ${dm(d)}${info(d).logged ? ' ✓' : ''}</option>`).join('')}</select>` : ''}
      ${sel.ex ? '<p class="lock">🤍 هذا يوم عذر، ولا غرامة فيه.</p>' : locked ? '<p class="lock">🔒 انتهت مهلة هذا اليوم، فلا يمكن تعديله.</p>' : lateNow ? '<p class="warn">⚠ مرّت مهلة هذا اليوم، فسيُسجَّل متأخرًا.</p>' : ''}
      <div id="tasks">${sc.tasks.map((t) => taskBox(t, st.draft[t.id], locked)).join('')}</div>
      <div class="total" id="tot" aria-live="polite"></div>
      ${locked ? '' : slider('sv', sel.logged ? 'اسحب لحفظ التعديل' : 'اسحب للحفظ')}
      <p class="note center">${locked ? '' : 'المهلة: قبل الساعة 6 صباح ' + esc(dn(add(st.selD, 2)))}${sel.edits ? ` · عُدّل ${N(sel.edits)} مرة` : ''}</p>
    </section>
    ${st.saved ? savedCard(cfgOf(st.saved.d)) : ''}
    <section class="card"><h2>أسبوعي <span class="note">${weekLabel(cur)}</span></h2>
      <div class="wk3"><div><b class="n">${r.total}</b><span>نقطة</span></div><div><b class="n">${stk}</b><span>${stk === 1 ? 'يوم' : 'أيام'} متتالية</span></div><div class="${r.fines ? 'bad' : ''}"><b class="n">${r.fines}</b><span>غرامات</span></div></div>
      ${prev ? `<p class="note">${r.total >= prev.total ? '📈' : '📉'} الأسبوع الماضي: ${N(prev.total)} نقطة${r.best ? ` · أفضل يوم هذا الأسبوع: ${dayLabel(r.best.d)} بـ${N(r.best.s.total)}` : ''}</p>` : r.best ? `<p class="note">أفضل يوم: ${dayLabel(r.best.d)} بـ${N(r.best.s.total)} نقطة</p>` : ''}
      <div class="strip">${weekDays(C).map((d) => { const x = rowOf[d]; return `<button class="${lvClass(x)}" ${x ? `data-day="${d}"` : 'disabled'} aria-label="${esc(dn(d))}"><span>${esc(dn(d).replace(/^ال/, ''))}</span><b class="n">${x && x.logged ? x.s.total : x && x.ex ? 'عذر' : '–'}</b></button>`; }).join('')}</div>
      <div class="legend"><span class="l3">كامل</span><span class="l2">متوسط</span><span class="l1">أدنى</span><span class="miss">ناقص</span></div>
      <p class="note">نقاط المتسابق الآخر مخفية حتى تُعلن النتائج.</p>
    </section>
    ${past.length ? `<details class="card"><summary><h2>أسابيعي السابقة</h2></summary><table><thead><tr><th>الأسبوع</th><th class="num">النقاط</th><th class="num">كامل</th><th class="num">غرامات</th></tr></thead><tbody>${past.map((w) => `<tr><td>${weekLabel(w.week)}</td><td class="num">${N(w.total)}</td><td class="num">${N(w.lv[3])}</td><td class="num">${N(w.fines)}</td></tr>`).join('')}</tbody></table></details>` : ''}
    ${more(C)}`;

    const upd = () => {
      for (const t of sc.tasks) {
        const box = main.querySelector(`[data-box="${String(t.id).replace(/["\\]/g, '')}"]`); if (!box) continue;
        const x = Math.max(0, Math.floor(+st.draft[t.id] || 0)), l = taskLv(t, x);
        box.querySelector('.tp').innerHTML = `${N(taskPts(t, x))} نقطة`;
        box.querySelector('.bar i').style.width = Math.min(100, (x / (+t.full || 1)) * 100) + '%';
        box.querySelector('.bar').className = 'bar b' + l;
        box.querySelector('.hz').textContent = t.unit === 'ثمن' ? hizb(x) : '';
        for (const ch of box.querySelectorAll('[data-set]')) ch.classList.toggle('on', +ch.dataset.v === x);
      }
      const s = score(st.draft, sc);
      $('#tot').innerHTML = `<div><span class="pill l${s.l}">${LV[s.l]}</span><span class="note">${s.bonus ? 'مع مكافأة ' + N(s.bonus) : s.l === 0 ? 'لم تبلغ الحد الأدنى بعد' : 'بلا مكافأة'}</span></div><div><b class="n">${s.total}</b> نقطة</div>`;
    };
    upd();

    const go = (d) => { st.selD = d; st.draft = null; st.saved = null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    for (const b of $$('[data-day]', main)) b.onclick = () => go(b.dataset.day);
    const od = $('#od'); if (od) od.onchange = () => { if (od.value) go(od.value); };
    for (const box of $$('[data-box]', main)) {
      const id = box.dataset.box, inp = box.querySelector('input'), t = sc.tasks.find((k) => k.id === id);
      const set = (v) => { v = Math.max(0, Math.min(9999, Math.floor(+v || 0))); st.draft[id] = v; inp.value = v; upd(); };
      box.querySelector('.minus').onclick = () => set((+st.draft[id] || 0) - 1);
      box.querySelector('.plus').onclick = () => set((+st.draft[id] || 0) + 1);
      for (const ch of box.querySelectorAll('[data-set]')) ch.onclick = () => set(t[ch.dataset.set]);
      inp.oninput = () => { st.draft[id] = inp.value === '' ? '' : Math.max(0, Math.min(9999, Math.floor(+inp.value || 0))); upd(); };
      inp.onfocus = () => inp.select();
    }
    bindSlider($('#sv'), async () => {
      const v = {}; for (const t of sc.tasks) v[t.id] = Math.max(0, Math.min(9999, Math.floor(+st.draft[t.id] || 0)));
      if (sel.used && sc.tasks.every((t) => (+sel.used.v[t.id] || 0) === v[t.id])) { toast('لم يتغير شيء'); return; }
      const d = st.selD;
      const p = store.addLog(user.uid, d, v);
      st.saved = { d, v };
      // الحفظ يظهر فورًا، ويُرفع للخادم في الخلفية حتى دون اتصال
      toast(navigator.onLine === false ? '⏳ حُفظ على جهازك، ويُرفع عند الاتصال' : '✅ تم الحفظ');
      render(); window.scrollTo({ top: 0, behavior: 'smooth' });
      try { await p; } catch (e) { st.saved = null; toast(errMsg(e)); render(); }
    });
    bindMore();
  }

  function taskBox(t, val, locked) {
    const v = val ?? '';
    return `<div class="tk" data-box="${esc(t.id)}">
      <div class="tk-h"><b>${esc(t.name)}</b><span class="tp"></span></div>
      <div class="stp"><button class="minus" ${locked ? 'disabled' : ''} aria-label="إنقاص ${esc(t.name)}">−</button>
        <label><input type="number" inputmode="numeric" min="0" max="9999" step="1" value="${esc(v)}" placeholder="0" ${locked ? 'disabled' : ''} aria-label="${esc(t.name)} بال${esc(t.unit)}"><span>${esc(t.unit)}</span><small class="hz"></small></label>
        <button class="plus" ${locked ? 'disabled' : ''} aria-label="زيادة ${esc(t.name)}">+</button></div>
      <div class="bar" aria-hidden="true"><i></i></div>
      <div class="chips">${[['min', 'الأدنى'], ['mid', 'المتوسط'], ['full', 'الكامل']].map(([k, l]) => `<button data-set="${k}" data-v="${+t[k]}" ${locked ? 'disabled' : ''}>${l} ${N(t[k])}</button>`).join('')}</div>
      <p class="note">${N(t.pts)} ${+t.pts === 1 ? 'نقطة' : 'نقاط'} لكل ${+t.per === 1 ? '' : N(t.per) + ' '}${esc(t.unit)}</p>
    </div>`;
  }

  function savedCard(c) {
    const sv = st.saved, s = score(sv.v, c);
    return `<section class="card done"><h2>✅ حُفظ يوم ${dayLabel(sv.d)}</h2>
      <table><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}</td><td class="num">${N(sv.v[t.id] ?? 0)} ${esc(t.unit)}</td><td class="num">${N(taskPts(t, sv.v[t.id]))} نقطة</td></tr>`).join('')}
      <tr><td>مكافأة ${esc(LV[s.l])}</td><td></td><td class="num">${N(s.bonus)} نقطة</td></tr>
      <tr class="sum"><td>المجموع</td><td></td><td class="num">${N(s.total)} نقطة</td></tr></tbody></table></section>`;
  }

  function more(c) {
    const hours = [19, 20, 21, 22, 23];
    return `<details class="card"><summary><h2>النتائج</h2></summary>${resultsList(st.results)}</details>
    <details class="card"><summary><h2>القواعد</h2></summary>${rulesCard(c)}</details>
    <details class="card"><summary><h2>حسابي</h2></summary>
      <label for="rn">اسمي في التحدي</label><div class="row"><input id="rn" class="grow" maxlength="40" value="${esc(st.me ? st.me.name : '')}"><button id="rb">حفظ</button></div>
      <label for="rh">تذكير يومي في تقويم هاتفي</label><div class="row"><select id="rh" class="grow">${hours.map((h) => `<option value="${h}" ${h === 21 ? 'selected' : ''}>الساعة ${h - 12} مساءً</option>`).join('')}</select><a class="btn ghost" id="ics" href="#" download="iltizam.ics">إضافة</a></div>
      <p class="note">يفتح ملف تقويم فيه تذكير يومي بتسجيل يومك.</p>
    </details>`;
  }
  function bindMore() {
    const rb = $('#rb');
    if (rb) rb.onclick = async () => {
      const n = $('#rn').value.trim(); if (!n) return toast('اكتب اسمك');
      try { await store.renameMe(user.uid, n); toast('✅ حُفظ الاسم'); } catch (e) { toast(errMsg(e)); }
    };
    const ics = $('#ics'), rh = $('#rh');
    if (ics && rh) {
      const make = () => {
        const h = String(rh.value).padStart(2, '0'), d = ymdTZ().replace(/-/g, '');
        const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//iltizam//AR', 'BEGIN:VEVENT', 'UID:iltizam-daily-reminder', `DTSTAMP:${d}T000000Z`,
          `DTSTART:${d}T${h}0000`, 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:تحدي الالتزام: سجّل يومك', `URL:${location.href.split('?')[0].split('#')[0]}`,
          'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:سجّل يومك في تحدي الالتزام', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        ics.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(body);
      };
      make(); rh.onchange = make;
    }
  }

  function renderName() {
    main.innerHTML = `<section class="card"><h2>اسمك في التحدي</h2><label for="nm">الاسم</label><input id="nm" maxlength="40" autocomplete="nickname"><div class="row" style="margin-top:12px"><button id="nb">حفظ</button></div></section>`;
    $('#nb').onclick = async () => {
      const n = $('#nm').value.trim(); if (!n) return toast('اكتب اسمك');
      try { await store.createMe(user.uid, n, user.email); } catch (e) { toast(errMsg(e)); }
    };
  }

  const tick = setInterval(() => { if (!document.activeElement || !document.activeElement.matches('input,select')) ready(); }, 60000);
  const onNet = () => ready();
  window.addEventListener('online', onNet);
  return () => { unsub.forEach((u) => u && u()); clearInterval(tick); window.removeEventListener('online', onNet); };
}
