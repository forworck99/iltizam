// واجهة المتسابق: يسجّل يومه بالأزرار، ويرى نقاطه بدقة، ويطلب تصحيحًا واحدًا عند الحاجة
import { esc, N, add, dm, dn, ymdTZ, dayStart, fmtDur, fmtClock, weekStartOf, TZ, DEVICE_TZ, zoneName, hourLabel, DAY_HOUR, weekLast, nextWeek, isSkip } from './util.js';
import { withDefaults, cfgForWeek, currentWeek, weekDays, weekEnd, weekSummary, dayInfo, groupBy, allWeeks, streak, score, LV, EDIT_MIN, STORY_NOTE, resultsAt, V6_FROM, dayCfg, rankPlayers, hasWinner } from './stats.js';
import { $, $$, toast, errMsg, slider, bindSlider, rulesCard, lvClass, levelPill, dayBadges, confirmDialog, weekResults, overallBoard, weekLabel, dayLabel, STORY_TXT, EXAM_TXT, celebrate } from './ui.js';

const taskPts = (t, x) => Math.floor(Math.max(0, +x || 0) / (+t.per || 1)) * (+t.pts || 0);
const taskLv = (t, x) => (x >= +t.full ? 3 : x >= +t.mid ? 2 : x >= +t.min ? 1 : 0);

// احتفال النتيجة الكاملة: متوقف حتى تُرسل صورة أو فيديو جديد (ضع مثلًا { img: 'img/x.jpg', who: /./ })
const CELEB = null;
export const hizb = (n) => {
  n = Math.max(0, Math.floor(+n || 0)); if (!n) return '';
  const h = Math.floor(n / 8), r = n % 8;
  const rt = { 2: 'ربع', 4: 'نصف', 6: 'ثلاثة أرباع' }[r] || (r === 1 ? 'ثمن' : r ? `${r} أثمان` : '');
  return 'يساوي ' + [h ? `${h} حزب` : '', h ? rt : (rt ? rt + ' حزب' : '')].filter(Boolean).join(' و');
};

export function startPlayer(store, user, main) {
  const st = { cfg: null, me: undefined, logs: [], decs: {}, weeks: {}, loaded: 0, view: null, selD: null, mode: 'view', draft: null, note: '', saved: null, resWeek: null, res: {}, board: '' };
  const unsub = [];
  const ready = () => { if (st.loaded >= 3) render(); };
  const once = (f) => { let d = false; return (x) => { f(x); if (!d) { d = true; st.loaded++; } ready(); }; };
  const fail = (e) => { main.innerHTML = `<section class="card"><p>${esc(errMsg(e))}</p><p class="note">إن استمر هذا، فأخبر المشرف أن ينشر قواعد الأمان الجديدة.</p><button id="rl">إعادة المحاولة</button></section>`; $('#rl').onclick = () => location.reload(); };

  unsub.push(store.watchConfig(once((c) => (st.cfg = c)), fail));
  unsub.push(store.watchMe(user.uid, once((m) => (st.me = m)), fail));
  unsub.push(store.watchMyLogs(user.uid, once((l) => (st.logs = l)), fail));
  unsub.push(store.watchMyDecisions(user.uid, (d) => { st.decs = d; ready(); }, () => {}));
  unsub.push(store.watchWeeks((w) => { st.weeks = w; ready(); }, () => {}));

  const T = () => withDefaults(st.cfg);
  const wsOf = (d) => weekStartOf(d, T().weekStart);
  // توقيت كل متسابق يضبطه المشرف، وإلا فتوقيت الجهاز لصاحبه وتوقيت المشرف لغيره
  // نونو في موريتانيا إن لم يحدد المشرف توقيتها
  const isNew = (ws) => !ws || ws >= V6_FROM;
  const tzOf = (uid, name, ws) => ((T().zones || {})[uid]) || (uid === user.uid ? DEVICE_TZ : isNew(ws) && /نونو|nono/i.test(name || '') ? 'Africa/Nouakchott' : TZ);
  const myTz = () => tzOf(user.uid);
  // ساعة بداية اليوم يضبطها المشرف لكل متسابق، وإلا فـ 12 منتصف الليل لسيدا و6 صباحًا لغيره
  // من 19/12: يبدأ يوم كل متسابق الساعة 12 منتصف الليل بتوقيت بلده، ما لم يغيّره المشرف
  const hourOf = (uid, name, ws) => { const ok = (h) => h !== undefined && h !== null && h !== ''; if (isNew(ws)) { const h = (T().hours || {})[uid]; return ok(h) ? +h : 0; } const h = (T().starts || {})[uid]; return ok(h) ? +h : /سيد/.test(name || '') ? 0 : DAY_HOUR; };
  const myH = (ws) => hourOf(user.uid, st.me && st.me.name, ws);
  const cfgOf = (d) => dayCfg(Object.assign(cfgForWeek(wsOf(d), T(), st.weeks), { tz: myTz(), hour: myH(wsOf(d)) }), d);
  const myDecs = (ws) => ((st.decs[ws] || {})[user.uid]) || {};
  const byDate = () => groupBy(st.logs, 'date');
  const info = (d, now = Date.now()) => dayInfo(d, byDate()[d], myDecs(wsOf(d))[d], cfgOf(d), now);

  // نتائج الجميع: تُقرأ بعد نهاية الأسبوع فقط
  function subResults(ws) {
    if (st.res[ws]) return;
    const box = (st.res[ws] = { logs: null, decs: {}, err: false, off: [] });
    box.off.push(store.watchWeekLogs(ws, (l) => { box.logs = l; render(); }, () => { box.err = true; render(); }));
    box.off.push(store.watchWeekDecisions(ws, (d) => { box.decs = d; render(); }, () => {}));
  }
  const weekPlayers = (ws, t, now) => {
    const box = st.res[ws], c = cfgForWeek(ws, t, st.weeks);
    if (!box || !box.logs) return null;
    return Object.entries(groupBy(box.logs, 'uid')).map(([uid, l]) => { const name = l.slice().sort((a, b) => b.ts - a.ts)[0].name || 'متسابق'; return { uid, name, r: weekSummary(l, (box.decs || {})[uid] || {}, Object.assign({}, c, { tz: tzOf(uid, name, c.weekStart), hour: hourOf(uid, name, c.weekStart) }), now) }; });
  };

  function render() {
    if (st.loaded < 3) return;
    if (!st.me) return renderName();
    const t = T(), now = Date.now(), tz = myTz(), h = myH(), td = ymdTZ(now, tz, h);

    if (td < t.weekStart) {
      main.innerHTML = `<section class="card hero"><h2>أهلًا ${esc(st.me.name)}</h2>
        <p class="big-msg">يبدأ التحدي <b>${dayLabel(t.weekStart)}</b> الساعة <b>${esc(hourLabel(h))}</b></p>
        <p class="countdown">بعد <b>${esc(fmtDur(dayStart(t.weekStart, tz, h) - now))}</b></p>
        <p class="note">يومك في التحدي يبدأ الساعة ${esc(hourLabel(h))}، فما تفعله قبلها يُحسب لليوم السابق.</p></section>${extras(cfgOf(t.weekStart))}`;
      return bindExtras();
    }

    const cur = currentWeek(t, now, tz, h);
    if (!st.view) st.view = cur;
    if (!st.selD) { const y = add(td, -1); st.selD = y >= t.weekStart && !isSkip(y) && !info(y).logged && now < info(y).deadline ? y : td; st.view = wsOf(st.selD); }
    const C = Object.assign(cfgForWeek(st.view, t, st.weeks), { tz, hour: myH(st.view) }), days = weekDays(C);
    const sel = info(st.selD), sc = cfgOf(st.selD);
    const r = weekSummary(st.logs, myDecs(st.view), C, now);
    const rowOf = Object.fromEntries(r.rows.map((x) => [x.d, x]));
    const weeks = allWeeks(t, st.weeks, now, tz, h).map((w) => w.weekStart);
    const vi = weeks.indexOf(st.view);
    const stk = streak(st.logs, Object.fromEntries(Object.entries(st.decs).map(([ws, m]) => [ws, m[user.uid] || {}])), t, st.weeks, now, tz, h);
    const pendingSync = st.logs.some((e) => e.pending);
    if (!st.draft) st.draft = Object.assign({}, sel.logged ? sel.used || {} : memGet(st.selD));

    main.innerHTML = `
    ${pendingSync ? '<div class="sync">⏳ حُفظ على جهازك، ويُرفع عند عودة الاتصال</div>' : ''}
    <section class="card hero">
      <p class="hello">أهلًا <b>${esc(st.me.name)}</b></p>
      <div class="wnav"><button class="ghost sm" id="wp" ${vi > 0 ? '' : 'disabled'} aria-label="الأسبوع السابق">›</button><b>${weekLabel(st.view)}</b><button class="ghost sm" id="wn" ${vi < weeks.length - 1 ? '' : 'disabled'} aria-label="الأسبوع التالي">‹</button></div>
      <div class="strip daypick">${days.map((d) => { const x = rowOf[d]; return `<button class="${lvClass(x)} ${d === st.selD ? 'sel' : ''}" ${d <= td ? `data-day="${d}"` : 'disabled'} aria-pressed="${d === st.selD}"><span>${esc(d === td ? 'اليوم' : dn(d).replace(/^ال/, ''))}</span><small>${N(dm(d))}</small><b class="n">${x && (x.logged || x.dec) ? x.s.total : '–'}</b></button>`; }).join('')}</div>
    </section>
    ${isSkip(st.selD) ? `<section class="card"><h2>${dayLabel(st.selD)}</h2><p class="big-msg">🗓️ هذا اليوم محذوف من التحدي</p><p class="note">لا يُسجَّل، ولا غرامة عليه. يبدأ الجدول الجديد ${esc(dn(st.view))} ${N(dm(st.view))} الساعة ${esc(hourLabel(h))}.</p></section>` : dayPanel(sel, sc, now)}
    ${storyCard(r.story, C, td, now)}
    ${examCard(r.exam)}
    <section class="card"><h2>أسبوعي <span class="note">${weekLabel(st.view)}</span></h2>
      <div class="wk3"><div><b class="n">${r.total}</b><span>نقطة معتمدة</span></div><div><b class="n">${stk}</b><span>${stk === 1 ? 'يوم' : 'أيام'} متتالية</span></div><div class="${r.fines ? 'bad' : ''}"><b class="n">${r.fines}</b><span>غرامات</span></div></div>
      ${r.fixPending ? `<p class="hold-note">معلق حتى قرار المشرف: ${N(r.fixPending)} نقطة تصحيح</p>` : ''}
      <div class="legend"><span class="l3">كامل</span><span class="l2">متوسط</span><span class="l1">أدنى</span><span class="hold">معلق</span><span class="miss">ناقص</span></div>
      <p class="note">توقيتك: ${esc(zoneName(tz))}، ويومك يبدأ الساعة ${esc(hourLabel(h))}</p>
    </section>
    ${resultsCard(t, cur, now)}${st.board || ''}
    ${extras(C)}`;

    if (!isSkip(st.selD)) bindDay(sel, sc);
    bindStory(C, td);
    for (const b of $$('[data-day]', main)) b.onclick = () => { st.selD = b.dataset.day; st.mode = 'view'; st.draft = null; st.note = ''; st.saved = null; render(); };
    $('#wp').onclick = () => { st.view = weeks[vi - 1]; st.selD = weekLast(st.view) <= td ? weekLast(st.view) : td; st.draft = null; st.mode = 'view'; render(); };
    $('#wn').onclick = () => { st.view = weeks[vi + 1]; st.selD = weekLast(st.view) <= td ? weekLast(st.view) : td; st.draft = null; st.mode = 'view'; render(); };
    for (const b of $$('[data-rw]', main)) b.onclick = () => { st.resWeek = b.dataset.rw; render(); };
    bindExtras();
  }

  // ── قصة الأسبوع: خانة مستقلة عن الجدول اليومي ──
  function storyCard(s, c, td, now) {
    if (!s) return '';
    const inWeek = td >= c.weekStart && td <= weekLast(c.weekStart);
    const P = N(s.P);
    let body;
    if (s.state === 'none') body = !c.finalAt && s.open && inWeek
      ? `<p class="note">إذا حفظت قصة هذا الأسبوع، فسجّل ذلك هنا في أي يوم. يعتمدها المشرف عند نهاية الأسبوع.</p><button class="wide" id="story">📖 حفظتُ القصة</button>`
      : '<p class="note">لم تُسجَّل القصة.</p>';
    else if (s.state === 'claimed') body = `<p class="state">✅ سجّلتَ حفظ القصة يوم ${esc(dn(s.claim.date))} ${N(dm(s.claim.date))}</p><p class="note">⏳ قيد الانتظار حتى يعتمدها المشرف عند نهاية الأسبوع: ${P} نقطة إن اعتمدها، وخصم ${P} إن رفضها.</p>`;
    else if (s.state === 'approved') body = `<p class="state gain">✅ اعتمدها المشرف: +${P} نقطة</p>`;
    else if (s.state === 'rejected') body = `<p class="state fine">رفضها المشرف: خصم ${P} نقطة</p>`;
    else body = `<p class="state fine">لم تُحفظ القصة هذا الأسبوع: خصم ${P} نقطة</p>`;
    return `<section class="card story"><div class="row between"><h2>📖 قصة الأسبوع</h2><span class="pill">${esc(STORY_TXT[s.state])}</span></div>${body}</section>`;
  }
  function examCard(s) {
    if (!s) return '';
    const P = N(s.P);
    const body = s.state === 'passed' ? '<p class="state gain">✅ نجحت في امتحان هذا الأسبوع</p>'
      : s.state === 'failed' ? `<p class="state fine">لم تنجح في الامتحان: خصم ${P} نقطة</p>`
      : `<p class="note">امتحان آخر الأسبوع في الأحزاب الستة المحفوظة، ويحدد المشرف طريقته. من رسب خُصمت منه ${P} نقطة.</p>`;
    return `<section class="card story"><div class="row between"><h2>📝 امتحان الأسبوع</h2><span class="pill">${esc(EXAM_TXT[s.state])}</span></div>${body}</section>`;
  }
  function bindStory(c, td) {
    const b = $('#story'); if (!b) return;
    b.onclick = async () => {
      if (!(await confirmDialog('حفظ القصة', `هل حفظت قصة هذا الأسبوع فعلًا؟ يعتمدها المشرف عند نهاية الأسبوع: ${c.story} نقطة إن اعتمدها، وخصم ${c.story} إن رفضها.`, 'نعم، حفظتها', 'لا'))) return;
      const d = td > weekLast(c.weekStart) ? weekLast(c.weekStart) : td;
      try {
        const p = store.addLog2(c.weekStart, { uid: user.uid, name: st.me.name, kind: 'log', note: STORY_NOTE, date: d, v: { story: 1 } });
        toast('✅ سُجّل حفظ القصة'); render(); await p;
      } catch (e) { toast(errMsg(e)); render(); }
    };
  }

  // ── الحفظ المؤقت على الجهاز حتى لا تُنسى الأرقام ──
  const memKey = (d) => `iltizam:mem:${user.uid}:${d}`;
  const memGet = (d) => { try { return JSON.parse(localStorage.getItem(memKey(d)) || '{}'); } catch { return {}; } };
  const memSet = (d, o) => { try { if (Object.keys(o).length) localStorage.setItem(memKey(d), JSON.stringify(o)); else localStorage.removeItem(memKey(d)); } catch { /* لا شيء */ } };

  // ── لوحة اليوم المختار ──
  function dayPanel(x, c, now) {
    const head = `<div class="row between"><h2>${dayLabel(x.d)}</h2>${levelPill(x)}</div>${c.restDay ? '<p class="rest">😌 يوم الراحة: يكفي فيه الحد الأدنى، ولا يُحسب ما زاد عليه.</p>' : ''}${dayBadges(x) ? `<p>${dayBadges(x)}</p>` : ''}`;
    const fin = !!c.finalAt;
    // لم يُسجَّل بعد، وما زال في مهلته: نموذج الحفظ
    if (!fin && !x.logged && !x.closed) {
      const left = x.deadline - now;
      return `<section class="card form">${head}
        ${formHtml(c, true)}
        ${slider('sv', 'اسحب لحفظ اليوم')}
        <p class="note center">المهلة: ${esc(dn(ymdTZ(x.deadline, c.tz, c.hour)))} ${N(dm(ymdTZ(x.deadline, c.tz, c.hour)))} الساعة ${esc(hourLabel(c.hour))}، بقي ${esc(fmtDur(left))}</p>
        <p class="note center">📌 زر الحفظ المؤقت بجانب كل مهمة يحفظ الرقم على جهازك حتى تعود.</p>
      </section>`;
    }
    // انتهت المهلة دون تسجيل
    if (!x.logged) {
      return `<section class="card">${head}<p class="lock">${fin ? '🔒 اعتمد المشرف النتائج النهائية لهذا الأسبوع.' : '⛔ انتهت مهلة هذا اليوم دون تسجيل، فلا يمكن تسجيله، وعليه غرامة التأخر وغرامة الحد الأدنى.'}</p></section>`;
    }
    // التعديل الحر أو التصحيح بعد التأكيد
    if (!fin && st.mode === 'edit' && x.editable) {
      return `<section class="card form fixing">${head}
        <p class="warn">✏️ تعديل حر حتى الساعة ${esc(fmtClock(x.editUntil, c.tz))}، بقي ${esc(fmtDur(x.editUntil - now))}</p>
        ${formHtml(c, false)}
        ${slider('sv', 'اسحب لحفظ التعديل')}
        <button class="ghost wide" id="fc">إلغاء</button></section>`;
    }
    if (!fin && st.mode === 'fix' && x.canFix) {
      const s = score(st.draft, c), more = s.total > x.baseS.total;
      return `<section class="card form fixing">${head}
        <p class="warn">✍️ طلب تصحيح: هذه فرصتك الوحيدة لتعديل هذا اليوم.</p>
        ${formHtml(c, false)}
        <label for="fn">سبب التصحيح ${more ? '<span class="fine">(إلزامي لأن النقاط زادت)</span>' : '<span class="note">(اختياري)</span>'}</label>
        <textarea id="fn" rows="3" maxlength="500" placeholder="اكتب ما الذي تغيّر ولماذا">${esc(st.note)}</textarea>
        <p class="note" id="fdiff"></p>
        ${slider('sv', 'اسحب لحفظ التعديلات')}
        <button class="ghost wide" id="fc">إلغاء</button>
      </section>`;
    }
    // اليوم محفوظ ومجمّد: عرض النتيجة وزر التعديل
    const v = x.used || {};
    return `<section class="card">${head}
      <table><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}</td><td class="num">${N(v[t.id] ?? 0)} ${esc(t.unit)}</td><td class="num">${N(taskPts(t, v[t.id]))} نقطة</td></tr>`).join('')}
      <tr><td>المكافأة</td><td></td><td class="num">${N(score(v, c).bonus)} نقطة</td></tr>
      <tr class="sum"><td>المعتمد</td><td></td><td class="num">${N(x.s.total)} نقطة</td></tr></tbody></table>
      ${x.fix ? `<p class="note">طلبت تصحيحًا${x.fix.note ? `: «${esc(x.fix.note)}»` : ''}</p>` : ''}
      ${fin ? '<p class="lock">🔒 اعتمد المشرف النتائج النهائية لهذا الأسبوع.</p>'
        : x.editable ? `<button class="ghost wide" id="ed">✏️ تعديل النتائج</button><p class="note center">التعديل الحر متاح حتى الساعة ${esc(fmtClock(x.editUntil, c.tz))}.</p>`
        : x.canFix ? '<button class="ghost wide" id="fx">طلب تصحيح</button><p class="note center">يُسمح بتصحيح واحد فقط لكل يوم.</p>'
        : '<p class="lock">🔒 هذا اليوم مقفل نهائيًا.</p>'}
    </section>${st.saved && st.saved.d === x.d ? savedCard(c) : ''}`;
  }

  function formHtml(c, mem) {
    const saved = mem ? memGet(st.selD) : {};
    return `<div id="tasks">${c.tasks.map((t) => taskBox(t, st.draft[t.id], false, mem ? saved[t.id] !== undefined : null)).join('')}</div><div class="total" id="tot" aria-live="polite"></div>`;
  }

  function bindDay(x, c) {
    const ed = $('#ed'); if (ed) ed.onclick = async () => {
      if (!(await confirmDialog('تعديل النتائج', 'هل تريد فعلًا تعديل نتائج هذا اليوم؟', 'نعم، أريد التعديل', 'لا'))) return;
      st.mode = 'edit'; st.draft = Object.assign({}, x.used || {}); render();
    };
    const fx = $('#fx'); if (fx) fx.onclick = async () => {
      if (!(await confirmDialog('طلب تصحيح', 'هذا تصحيح واحد فقط لهذا اليوم، ولا تعديل بعده. هل تريد المتابعة؟', 'نعم، أريد التصحيح', 'لا'))) return;
      st.mode = 'fix'; st.draft = Object.assign({}, x.used || {}); st.note = ''; render();
    };
    const fc = $('#fc'); if (fc) fc.onclick = () => { st.mode = 'view'; st.draft = null; render(); };
    if (!$('#tasks')) return;
    const memOn = !x.logged;
    const upd = () => {
      for (const t of c.tasks) {
        const box = main.querySelector(`[data-box="${String(t.id).replace(/["\\]/g, '')}"]`); if (!box) continue;
        const v = Math.max(0, Math.floor(+st.draft[t.id] || 0)), l = taskLv(t, v);
        box.querySelector('.tp').innerHTML = `${N(taskPts(t, v))} نقطة`;
        box.querySelector('.bar i').style.width = Math.min(100, (v / (+t.full || 1)) * 100) + '%';
        box.querySelector('.bar').className = 'bar b' + l;
        box.querySelector('.hz').textContent = t.unit === 'ثمن' ? hizb(v) : '';
        for (const ch of box.querySelectorAll('[data-set]')) ch.classList.toggle('on', +ch.dataset.v === v);
      }
      const s = score(st.draft, c);
      $('#tot').innerHTML = `<div><span class="pill l${s.l}">${LV[s.l]}</span><span class="note">${s.bonus ? 'مع مكافأة ' + N(s.bonus) : s.l === 0 ? 'لم تبلغ الحد الأدنى بعد' : 'بلا مكافأة'}</span></div><div><b class="n">${s.total}</b> نقطة</div>`;
      const fd = $('#fdiff');
      if (fd) { const dlt = s.total - x.baseS.total; fd.innerHTML = dlt > 0 ? `الزيادة ${N(dlt)} نقطة ستبقى معلقة حتى يقرها المشرف.` : dlt < 0 ? `النقص ${N(-dlt)} نقطة يُعتمد فورًا.` : 'لا تغيير في النقاط.'; }
    };
    for (const box of $$('[data-box]', main)) {
      const id = box.dataset.box, inp = box.querySelector('input'), t = c.tasks.find((k) => k.id === id);
      const set = (v) => { v = Math.max(0, Math.min(9999, Math.floor(+v || 0))); st.draft[id] = v; inp.value = v; upd(); };
      box.querySelector('.minus').onclick = () => set((+st.draft[id] || 0) - 1);
      box.querySelector('.plus').onclick = () => set((+st.draft[id] || 0) + 1);
      for (const ch of box.querySelectorAll('[data-set]')) ch.onclick = () => set(t[ch.dataset.set]);
      inp.oninput = () => { st.draft[id] = inp.value === '' ? '' : Math.max(0, Math.min(9999, Math.floor(+inp.value || 0))); upd(); };
      inp.onfocus = () => inp.select();
      const pin = box.querySelector('.pin');
      if (pin && memOn) pin.onclick = () => {
        const m = memGet(st.selD);
        if (pin.classList.contains('on') && +m[id] === Math.floor(+st.draft[id] || 0)) { delete m[id]; pin.classList.remove('on'); toast('أُزيل الحفظ المؤقت'); }
        else { m[id] = Math.max(0, Math.floor(+st.draft[id] || 0)); pin.classList.add('on'); toast(`📌 حُفظ ${t.name} مؤقتًا على جهازك`); }
        memSet(st.selD, m);
      };
    }
    const fn = $('#fn'); if (fn) fn.oninput = () => { st.note = fn.value; };
    upd();
    const values = () => { const v = {}; for (const t of c.tasks) v[t.id] = Math.max(0, Math.min(9999, Math.floor(+st.draft[t.id] || 0))); return v; };
    const send = async (kind, v, note) => {
      const ws = wsOf(x.d), d = x.d, p = store.addLog2(ws, { uid: user.uid, name: st.me.name, kind, note: note || '', date: d, v });
      st.saved = { d, v }; st.mode = 'view'; st.draft = Object.assign({}, v); st.note = '';
      if (kind === 'log') memSet(d, {});
      toast(navigator.onLine === false ? '⏳ حُفظ على جهازك، ويُرفع عند الاتصال' : '✅ تم الحفظ');
      render(); window.scrollTo({ top: 0, behavior: 'smooth' });
      if (CELEB && kind === 'log' && score(v, c).l === 3 && CELEB.who.test(st.me.name || '')) setTimeout(() => celebrate(CELEB), 350);
      try { await p; } catch (e) { st.saved = null; toast(errMsg(e)); render(); }
    };
    bindSlider($('#sv'), async () => {
      const v = values(), now = Date.now();
      if (st.mode === 'fix') {
        const more = score(v, c).total > x.baseS.total;
        if (more && !st.note.trim()) { toast('اكتب سبب التصحيح أولًا'); $('#fn').focus(); return; }
        if (c.tasks.every((t) => (+((x.used || {})[t.id]) || 0) === v[t.id])) { toast('لم يتغير شيء'); return; }
        const ok = await confirmDialog('هذه فرصتك الأخيرة', 'بعد الموافقة لن تستطيع تعديل نتائج هذا اليوم أبدًا. هل تريد الحفظ؟', 'موافق، احفظ', 'رجوع');
        if (!ok) return;
        return send('fix', v, st.note.trim());
      }
      if (st.mode === 'edit') {
        if (now > x.editUntil) { toast('انتهت مدة التعديل الحر'); st.mode = 'view'; render(); return; }
        if (c.tasks.every((t) => (+((x.used || {})[t.id]) || 0) === v[t.id])) { toast('لم يتغير شيء'); return; }
        return send('log', v, '');
      }
      if (x.logged) { toast('هذا اليوم محفوظ من قبل'); render(); return; }
      if (now > x.deadline) { toast('انتهت مهلة هذا اليوم'); render(); return; }
      return send('log', v, '');
    });
    // يُقفل نموذج التعديل في وقته
    if (x.editable || !x.logged) { clearTimeout(st.lockT); st.lockT = setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input,textarea')) render(); }, Math.max(1000, Math.min(60e3, (x.logged ? x.editUntil : x.deadline) - Date.now() + 500))); }
  }

  function taskBox(t, val, locked, pinned) {
    const v = val ?? '';
    return `<div class="tk" data-box="${esc(t.id)}">
      <div class="tk-h"><b>${esc(t.name)}</b><span class="tp"></span>${pinned === null || pinned === undefined ? '' : `<button type="button" class="pin ${pinned ? 'on' : ''}" aria-label="حفظ ${esc(t.name)} مؤقتًا">📌</button>`}</div>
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
    return `<section class="card done"><h2>✅ حُفظ</h2>
      <table><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}</td><td class="num">${N(sv.v[t.id] ?? 0)} ${esc(t.unit)}</td><td class="num">${N(taskPts(t, sv.v[t.id]))} نقطة</td></tr>`).join('')}
      <tr><td>مكافأة ${esc(LV[s.l])}</td><td></td><td class="num">${N(s.bonus)} نقطة</td></tr>
      <tr class="sum"><td>المجموع</td><td></td><td class="num">${N(s.total)} نقطة</td></tr></tbody></table></section>`;
  }

  // ── نتائج الجميع ──
  function resultsCard(t, cur, now) {
    const ended = allWeeks(t, st.weeks, now, myTz(), myH()).map((w) => w.weekStart).filter((ws) => now >= resultsAt(ws));
    if (!ended.length) return `<section class="card"><h2>النتائج</h2><p class="note">تظهر نتائج الجميع تلقائيًا ${esc(dn(nextWeek(cur)))} ${N(dm(nextWeek(cur)))} الساعة 6 صباحًا، عند نهاية الأسبوع.</p></section>`;
    if (!st.resWeek || !ended.includes(st.resWeek)) st.resWeek = ended[ended.length - 1];
    for (const w of ended) subResults(w);
    const ws = st.resWeek;
    const box = st.res[ws] || {}, c = cfgForWeek(ws, t, st.weeks);
    let body;
    if (box.err) body = '<p class="note">تظهر النتائج خلال ساعة من نهاية الأسبوع. إن طال ذلك، فأخبر المشرف.</p>';
    else if (!box.logs) body = '<p class="note">جارٍ التحميل…</p>';
    else body = weekResults(weekPlayers(ws, t, now), c);
    // الترتيب العام التشريفي من كل الأسابيع المنتهية
    const totals = {};
    for (const w of ended) {
      const ps = weekPlayers(w, t, now); if (!ps) continue;
      const top = rankPlayers(ps);
      for (const p of ps) { const o = (totals[p.uid] ||= { name: p.name, total: 0, wins: 0 }); o.total += p.r.total; o.name = p.name; }
      if (hasWinner(top)) totals[top[0].uid].wins++;
    }
    st.board = overallBoard(totals, ended.length);
    return `<section class="card"><h2>النتائج ${c.finalAt ? '<span class="pill l3">نهائية</span>' : '<span class="pill">أولية</span>'}</h2>
      ${ended.length > 1 ? `<div class="seg wrap">${ended.slice().reverse().slice(0, 6).map((w) => `<button class="${w === ws ? 'on' : ''}" data-rw="${w}">${N(dm(w))}</button>`).join('')}</div>` : ''}
      <p class="note">أسبوع ${weekLabel(ws)}</p>${body}
      <p class="note">نقاط التصحيح المعلقة لا تدخل المجموع حتى يقرها المشرف، وتتحدّث النتائج مع كل قرار.</p></section>`;
  }

  function extras(c) {
    const hours = [19, 20, 21, 22, 23];
    return `<details class="card"><summary><h2>القواعد</h2></summary>${rulesCard(c)}</details>
    <details class="card"><summary><h2>حسابي</h2></summary>
      <label for="rn">اسمي في التحدي</label><div class="row"><input id="rn" class="grow" maxlength="40" value="${esc(st.me ? st.me.name : '')}"><button id="rb">حفظ</button></div>
      <label for="rh">تذكير يومي في تقويم هاتفي</label><div class="row"><select id="rh" class="grow">${hours.map((h) => `<option value="${h}" ${h === 21 ? 'selected' : ''}>الساعة ${h - 12} مساءً</option>`).join('')}</select><a class="btn ghost" id="ics" href="#" download="iltizam.ics">إضافة</a></div>
      <p class="note">يفتح ملف تقويم فيه تذكير يومي بتسجيل يومك.</p>
    </details>`;
  }
  function bindExtras() {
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

  const tick = setInterval(() => { if (!document.activeElement || !document.activeElement.matches('input,select,textarea')) render(); }, 60000);
  const onNet = () => render();
  window.addEventListener('online', onNet);
  return () => { unsub.forEach((u) => u && u()); Object.values(st.res).forEach((b) => b.off && b.off.forEach((f) => f && f())); clearInterval(tick); clearTimeout(st.lockT); window.removeEventListener('online', onNet); };
}
