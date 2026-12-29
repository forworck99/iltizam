// عناصر واجهة مشتركة
import { esc, N, dm, dn, add, fmtTime, weekLen, weekLast, isSkip } from './util.js';
import { LV, rankPlayers, isTie, hasWinner } from './stats.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function toast(msg, action) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="sm">${esc(action.label)}</button>` : ''}`;
  if (action) t.querySelector('button').onclick = action.run;
  t.className = 'show' + (action ? ' act' : '');
  clearTimeout(toast._t);
  if (!action) toast._t = setTimeout(() => (t.className = ''), 2600);
}

export const errMsg = (e) => {
  const c = (e && e.code) || '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'البريد أو كلمة المرور غير صحيحة';
  if (c.includes('email-already-in-use')) return 'هذا البريد مسجّل من قبل، فادخل بدلًا من إنشاء حساب';
  if (c.includes('weak-password')) return 'كلمة المرور قصيرة، فاجعلها 6 أحرف على الأقل';
  if (c.includes('invalid-email')) return 'البريد غير صحيح';
  if (c.includes('too-many-requests')) return 'محاولات كثيرة، فانتظر قليلًا';
  if (c.includes('network') || c.includes('unavailable')) return 'لا يوجد اتصال بالإنترنت';
  if (c.includes('permission-denied')) return 'لا تملك صلاحية لهذا';
  return 'حدث خطأ، فحاول مرة أخرى';
};

// «اسحب للتأكيد» بدل الضغط، حتى لا يُحفظ شيء بالخطأ
export function slider(id, label) {
  return `<div class="slide" id="${id}"><input type="range" min="0" max="100" value="0" aria-label="${esc(label)}"><span>${esc(label)} ⟵</span></div>`;
}
export function bindSlider(el, onDone) {
  if (!el) return;
  const r = el.querySelector('input');
  const reset = () => { r.value = 0; el.style.setProperty('--p', '0%'); };
  r.addEventListener('input', () => {
    el.style.setProperty('--p', r.value + '%');
    if (+r.value >= 96 && !el.classList.contains('busy')) {
      el.classList.add('busy'); r.disabled = true;
      if (navigator.vibrate) try { navigator.vibrate(15); } catch { /* لا شيء */ }
      Promise.resolve(onDone()).finally(() => { el.classList.remove('busy'); r.disabled = false; reset(); });
    }
  });
  r.addEventListener('change', () => { if (+r.value < 96) reset(); });
  // زر بديل لمن لا يستطيع السحب (لوحة المفاتيح وقارئ الشاشة)
  r.addEventListener('keydown', (e) => { if (e.key === 'Enter') { r.value = 100; r.dispatchEvent(new Event('input')); } });
}

// زر يحتاج ضغطتين للتأكيد
export function twoStep(btn, label, run) {
  if (!btn) return;
  const orig = btn.textContent;
  btn.onclick = async () => {
    if (btn.dataset.sure !== '1') {
      btn.dataset.sure = '1'; btn.textContent = label; btn.classList.add('warnb');
      setTimeout(() => { btn.dataset.sure = ''; btn.textContent = orig; btn.classList.remove('warnb'); }, 4000);
      return;
    }
    btn.disabled = true;
    try { await run(); } finally { btn.disabled = false; btn.dataset.sure = ''; btn.textContent = orig; btn.classList.remove('warnb'); }
  };
}

export const lvClass = (x) => (!x ? 'fut' : x.latePending ? 'hold' : x.logged || (x.dec && x.dec.action === 'set') ? (x.counted ? 'l' + x.s.l : 'miss') : x.pending ? 'pend' : 'miss');

export function levelPill(x) {
  if (x.latePending) return '<span class="pill hold">معلق</span>';
  if (x.logged || (x.dec && x.dec.action === 'set')) return x.counted ? `<span class="pill l${x.s.l}">${LV[x.s.l]}</span>` : '<span class="pill l0">مرفوض</span>';
  return x.pending ? '<span class="pill">لم يُسجَّل</span>' : '<span class="pill l0">لم يُسجَّل</span>';
}

// حالة اليوم بكلمات قصيرة
export function dayBadges(x) {
  const b = [];
  if (x.late && !(x.dec && x.dec.action === 'set')) b.push('<span class="tag red">انتهت المهلة دون تسجيل</span>');
  if (x.fixPending) b.push(`<span class="tag hold">${N(x.fixPending)} نقطة معلقة (تصحيح)</span>`);
  if (x.fixAuto) b.push('<span class="tag">صُحّح بالنقص</span>');
  if (x.dec) b.push(`<span class="tag ok">${x.dec.action === 'approve' ? 'اعتمده المشرف' : x.dec.action === 'reject' ? 'رفضه المشرف' : 'عدّله المشرف'}</span>`);
  if (x.fines) b.push(`<span class="tag red">غرامة ${N(x.fines)}</span>`);
  return b.join(' ');
}

// تفاصيل يوم للمشرف: كل حفظ ووقته وقيمه وسببه
export function dayLog(x, c) {
  if (!x.list || !x.list.length) return '<p class="note">لا تسجيل.</p>';
  const tag = (e) => e === x.base ? '<span class="pill l2">الحفظ المعتمد</span>' : e === x.fix ? '<span class="pill hold">طلب تصحيح</span>' : (e.kind === 'log' && e.ts <= x.editUntil) ? '<span class="pill">تعديل حر</span>' : '<span class="pill l0">لا يُحتسب</span>';
  return `<ol class="log">${x.list.map((e) => `<li><b>${esc(fmtTime(e.ts, c.tz))}</b> ${tag(e)}<br><span class="note">${c.tasks.map((t) => `${esc(t.name)} ${N(e.v[t.id] ?? 0)}`).join(' · ')}</span>${e.note ? `<br><span class="quote">«${esc(e.note)}»</span>` : ''}</li>`).join('')}</ol>`;
}

// نافذة تأكيد داخل الصفحة
export function confirmDialog(title, text, ok = 'موافق', cancel = 'إلغاء') {
  return new Promise((res) => {
    const w = document.createElement('div');
    w.className = 'modal'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.innerHTML = `<div class="box"><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button class="ok">${esc(ok)}</button><button class="ghost no">${esc(cancel)}</button></div></div>`;
    document.body.appendChild(w);
    const done = (v) => { w.remove(); res(v); };
    w.querySelector('.ok').onclick = () => done(true);
    w.querySelector('.no').onclick = () => done(false);
    w.onclick = (e) => { if (e.target === w) done(false); };
    w.querySelector('.no').focus();
  });
}

// نتائج أسبوع لكل المتسابقين
export function weekResults(ps, c) {
  if (!ps.length) return '<p class="note">لا تسجيلات في هذا الأسبوع.</p>';
  const sorted = rankPlayers(ps);
  const tie = isTie(sorted), ff = sorted.some((p) => p.r.forfeit);
  const fin = !!c.finalAt, top = sorted[0];
  const badge = hasWinner(sorted) || tie ? `<button type="button" class="winner ${fin ? 'final' : 'temp'}" aria-label="${tie ? 'تعادل' : 'الفائز ' + esc(top.name)}">
      <span class="medal" aria-hidden="true"><span>${tie ? '🤝' : '🏆'}</span></span>
      <span class="wtxt"><b>${tie ? 'تعادل' : esc(top.name)}</b><small>${tie ? 'النقاط متساوية' : ff ? 'فوز تلقائي' : `${N(top.r.total)} نقطة`}</small></span>
      <span class="wtag">${fin ? '✓ معتمد' : 'مؤقت'}</span></button>` : '';
  // الأيام التي لم تُسجَّل في نتائج أولية: قيد الانتظار
  const waiting = (p) => fin ? [] : p.r.rows.filter((x) => !x.logged && !x.dec && !x.closed).map((x) => x.d);
  const anyWait = !fin && sorted.some((p) => waiting(p).length);
  return `${fin ? '' : '<p class="prelim">📋 نتائج أولية، وتصير نهائية بعد اعتماد المشرف</p>'}${badge}<table><thead><tr><th>الاسم</th><th class="num">النقاط</th>${c.story ? '<th class="num">القصة</th>' : ''}${c.exam ? '<th class="num">الامتحان</th>' : ''}<th class="num">معلق تصحيح</th><th class="num">غرامات</th></tr></thead><tbody>
    ${sorted.map((p, i) => `<tr><td>${i === 0 && !tie && sorted.length > 1 ? '🏆 ' : ''}${esc(p.name)}${p.r.forfeit ? ' <span class="fine">(خسارة تلقائية)</span>' : ''}</td><td class="num"><b>${N(p.r.total)}</b></td>${c.story ? `<td class="num">${storyCell(p.r.story)}</td>` : ''}${c.exam ? `<td class="num">${examCell(p.r.exam)}</td>` : ''}<td class="num">${p.r.fixPending ? N(p.r.fixPending) : '–'}</td><td class="num ${p.r.fines ? 'fine' : ''}">${N(p.r.fines)}</td></tr>`).join('')}</tbody></table>
    ${sorted.map((p) => `<div class="mini"><b>${esc(p.name)}</b><div class="strip sm">${weekDaysOf(c).map((d) => { const x = p.r.rows.find((k) => k.d === d); return !fin && x && !x.logged && !x.dec && !x.closed ? `<span class="wait" title="${esc(dn(d))}: قيد الانتظار">⏳</span>` : `<span class="${lvClass(x)}" title="${esc(dn(d))}">${x && (x.logged || x.dec) ? N(x.s.total || x.latePending) : '–'}</span>`; }).join('')}</div>${waiting(p).length ? `<p class="note">⏳ قيد الانتظار: ${waiting(p).map((d) => esc(dn(d))).join('، ')}</p>` : ''}</div>`).join('')}
    ${anyWait ? '<p class="note">الأيام التي ما زالت في مهلتها قيد الانتظار حتى تُسجَّل أو تنتهي مهلتها.</p>' : ''}
    <p class="note">${tie ? 'تعادل في النقاط. ' : ''}مجموع الرهان والغرامات: ${N(ps.reduce((a, p) => a + (+c.bet || 0) + p.r.fines, 0))}</p>`;
}
// حالة القصة بكلمة قصيرة
export const STORY_TXT = { none: 'لم تُسجَّل بعد', claimed: 'قيد الانتظار', approved: 'اعتُمدت', rejected: 'رُفضت', missed: 'لم تُحفظ' };
export function storyCell(s) {
  if (!s) return '–';
  if (s.state === 'claimed' || s.state === 'none') return `<span class="wait" title="${esc(STORY_TXT[s.state])}">⏳</span>`;
  return `<span class="${s.pts > 0 ? 'gain' : 'fine'}">${s.pts > 0 ? '+' : '−'}${N(Math.abs(s.pts))}</span>`;
}
export const EXAM_TXT = { pending: 'قيد الانتظار', passed: 'ناجح', failed: 'راسب' };
export function examCell(s) {
  if (!s) return '–';
  if (s.state === 'pending') return '<span class="wait" title="قيد الانتظار">⏳</span>';
  return s.state === 'passed' ? '<span class="gain">✓ ناجح</span>' : `<span class="fine">−${N(s.P)}</span>`;
}
const weekDaysOf = (c) => [...Array(weekLen(c.weekStart))].map((_, i) => add(c.weekStart, i)).filter((d) => !isSkip(d));

// قواعد الخطة 8: مجموعات قصيرة بترقيم متصل
function rules8(c) {
  const g = (title, items, start) => `<h3 class="rgroup">${title}</h3><ol class="rules" start="${start}">${items.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  const A = [
    'الأسبوع من <b>الثلاثاء</b> إلى <b>الاثنين</b>، ويبدأ يوم كل متسابق الساعة 12 منتصف الليل بتوقيت بلده.',
    'الاثنين <b>يوم راحة</b>: يكفي فيه الحد الأدنى، ولا يُحسب ما زاد عليه.',
    'يُسجَّل كل يوم خلال <b>24 ساعة</b> بعد نهايته، ثم يُغلق إلى الأبد: نقاطه صفر، وعليه غرامتا التأخر والحد الأدنى.',
    'بعد الحفظ تتجمّد النتائج: تعديل حر لمدة 30 دقيقة، ثم تصحيح واحد، النقص فيه يُقبل فورًا، والزيادة بسببٍ وموافقة المشرف.',
    'لا قضاء: كل يوم صفحة مستقلة.',
  ];
  const B = [
    'أذكار الصباح قبل <b>طلوع الشمس</b>، وأذكار المساء قبل مضيّ <b>ساعة على الغروب</b>. والنائم معذور حتى يستيقظ، وله <b>نصف ساعة</b> بعد استيقاظه، وما فات ذلك لا يُحسب.',
    'القيام بين العشاء والفجر، بحزب كل يوم مع حفظه، من حزب «سبّح» صعودًا بالترتيب. وصاحب العذر من الصلاة يقرأ ورده، ويُحسب له كاملًا.',
    'البقرة تُقرأ <b>بصوت مسموع</b>، ولا تُحسب القراءة بلا صوت.',
    `امتحان آخر الأسبوع في الأحزاب الستة المحفوظة، والراسب يُخصم منه <b>${N(c.exam || 100)}</b> نقطة.`,
    'الإنجليزية: شادوينغ وكتابة وقراءة، 10 دقائق لكل منها. والرياضة يختار كل متسابق تمارينه.',
  ];
  const C = [
    'لا يُحسب ما زاد على الحد الكامل.',
    `مكافأة ${N(c.bonusMid)} للمتوسط و${N(c.bonusFull)} للكامل، إذا بلغت كل المهام المستوى نفسه.`,
    `غرامة النقص عن الأدنى <b>${N(c.penMin)}</b>، وغرامة التأخر <b>${N(c.penLate)}</b>، وكلتاهما تُضاف إلى الرهان.`,
    'إذا عدّل المشرف يومًا، حُسبت غرامته على نتيجته بعد التعديل: غرامة الأدنى فقط إن بقي دونه، ولا غرامة تأخر.',
    'فائز الأسبوع يأخذ الرهان والغرامات كلها.',
    `التحدي ${N(c.minWeeks || 10)} أسابيع على الأقل، ومن توقف قبلها خسر المبلغ المرهون (${N(c.deposit || 60000)}) لصاحبه.`,
    `من تأخر ${N(c.payDays || 3)} أيام عن الدفع بعد نهاية الأسبوع يُعدّ منسحبًا.`,
  ];
  const D = [
    'من طلب من صاحبه أن <b>يسامحه</b> أو يتسامح معه، خسر الأسبوع فورًا، وفاز صاحبه.',
    'ومن <b>تعاطف</b> مع صاحبه، خسر الأسبوع كذلك، وذهبت الجائزة كلها لصاحبه.',
  ];
  let n = 1;
  const out = [['🕐 الوقت', A], ['📿 العبادات', B], ['⚖️ النقاط والرهان', C], ['🛑 الخسارة التلقائية', D]].map(([t, l]) => { const h = g(t, l, n); n += l.length; return h; });
  return out.join('');
}
export function rulesCard(c) {
  const v5 = +c.plan >= 5, p5 = +c.plan === 5, p6 = +c.plan >= 6;
  const table = `<table><thead><tr><th>المهمة</th><th class="num">الأدنى</th><th class="num">المتوسط</th><th class="num">الكامل</th></tr></thead><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}<br><span class="note">${N(t.pts)} ${+t.pts === 1 ? 'نقطة' : 'نقاط'} لكل ${+t.per === 1 ? '' : N(t.per) + ' '}${esc(t.unit)}</span></td><td class="num">${N(t.min)}</td><td class="num">${N(t.mid)}</td><td class="num">${N(t.full)}</td></tr>`).join('')}${c.exam ? `<tr><td>امتحان آخر الأسبوع<br><span class="note">مرة في الأسبوع</span></td><td class="num" colspan="3">خصم ${N(c.exam)} على الراسب</td></tr>` : ''}${c.story ? `<tr><td>حفظ قصة<br><span class="note">مرة في الأسبوع</span></td><td class="num" colspan="3">${N(c.story)} نقطة، أو خصم ${N(c.story)}</td></tr>` : ''}</tbody></table>`;
  if (+c.plan >= 8) return table + rules8(c);
  return `${table}
  <ol class="rules">
    <li>مكافأة المتوسط ${N(c.bonusMid)} نقطة، ومكافأة الكامل ${N(c.bonusFull)} نقطة، إذا بلغت كل المهام المستوى نفسه.</li>
    <li>أقصى ما يُحسب لكل مهمة هو حدها الكامل، وما زاد عليه لا يُحسب.</li>
    ${p6 ? '<li>يبدأ يوم كل متسابق الساعة 12 منتصف الليل بتوقيت بلده، ومدة اليوم 24 ساعة.</li>' : v5 ? '<li>يبدأ يوم سيدا الساعة 12 منتصف الليل، ويبدأ يوم نونو الساعة 6 صباحًا، كلٌّ بتوقيت بلده، ومدة اليوم 24 ساعة.</li>' : '<li>اليوم يبدأ الساعة 6 صباحًا وينتهي الساعة 6 صباح اليوم التالي، بتوقيت بلد كل متسابق.</li>'}
    <li>لا قضاء أبدًا: عمل كل يوم مستقل تمامًا عن غيره.</li>
    <li>القيام يكون بين صلاة العشاء وصلاة الفجر فقط.</li>
    ${p6 ? `<li>القيام بحزب كل يوم مع حفظه: نبدأ من آخر القرآن من حزب «سبّح» صعودًا، وكل يوم بالحزب الذي يلي حزب أمسه.</li>
    <li>امتحان آخر الأسبوع في الأحزاب الستة المحفوظة، ويحدد المشرف طريقته. ومن رسب خُصمت من نقاطه ${N(c.exam || 100)} نقطة.</li>
    <li>تُقرأ البقرة بصوت مسموع، ولا تُحسب القراءة بلا صوت.</li>
    <li>الإنجليزية ${N(30)} دقيقة: الشادوينغ ${N(10)} دقائق، والكتابة ${N(10)} دقائق، والقراءة ${N(10)} دقائق.</li>
    <li>الرياضة ربع ساعة يوميًا، وكل متسابق يختار تمارينه.</li>
    <li>يوم الراحة: يومٌ في الأسبوع يكتفي فيه المتسابق بالحد الأدنى فقط.</li>` : ''}
    ${p5 ? `<li>القيام بحزب مرتب: من بدأ من أول البقرة يصلي كل يوم بالحزب الذي يلي حزب أمسه، وكذلك من بدأ من آخر القرآن.</li>
    <li>تُقرأ البقرة بصوت مسموع، ولا تُحسب القراءة بلا صوت.</li>` : ''}
    ${c.story ? `<li>حفظ قصة واحدة في الأسبوع: يسجّل المتسابق حفظها في أي يوم شاء من الأسبوع، ويعتمدها المشرف عند نهاية الأسبوع.</li>
    <li>إن اعتمد المشرف القصة أُضيفت ${N(c.story)} نقطة، وإن رفضها أو لم تُحفظ خُصمت ${N(c.story)} نقطة، ولا وسط بينهما. ولا تدخل القصة في مكافأة المستوى.</li>` : ''}
    <li>من منعه عذر من الصلاة، يقرأ ورد القيام قراءةً، ويُحسب له كاملًا.</li>
    <li>بعد الحفظ تُجمَّد نتائج اليوم، ولا تُعدَّل إلا بالضغط على زر التعديل وتأكيده. والتعديل الحر متاح ${N(30)} دقيقة من أول حفظ.</li>
    <li>بعدها تصحيح واحد فقط: إن نقصت النقاط اعتُمد فورًا، وإن زادت عُلّقت الزيادة حتى يقرها المشرف، ويجب ذكر السبب.</li>
    <li>لكل يوم مهلة 24 ساعة بعد نهايته للتسجيل، ومنه آخر يوم في الأسبوع.</li>
    <li>بعد المهلة لا يمكن تسجيل اليوم أبدًا: تُلغى نقاطه، وعليه غرامة التأخر وغرامة الحد الأدنى.</li>
    <li>غرامة النقص عن الأدنى: ${N(c.penMin)} عن كل يوم.</li>
    <li>غرامة التأخر: ${N(c.penLate)}.</li>
    <li>الرهان أقله ${N(10000)} لكل متسابق، ويمكن زيادته باتفاق المتسابقَين.</li>
    <li>الغرامات تُضاف إلى الرهان، ويأخذ فائز الأسبوع المجموع كله.</li>
    <li>مدة التحدي ${N(c.minWeeks)} أسابيع على الأقل.</li>
    <li>مبلغ مرهون قدره ${N(c.deposit)}، يأخذه المتسابق الآخر إذا توقف أحدهما قبل نهاية الأسابيع ${N(c.minWeeks)}.</li>
    <li>من تأخر في دفع غراماته ومستحقاته ${N(c.payDays)} أيام بعد نهاية الأسبوع، يُعدّ منسحبًا تلقائيًا، ويأخذ الآخر المبلغ المرهون.</li>
</ol>`;
}

export function resultsList(results) {
  const list = (results || []).slice().sort((a, b) => String(b.week).localeCompare(String(a.week)));
  if (!list.length) return '<p class="note">تظهر النتائج هنا عندما تُعلن في نهاية الأسبوع.</p>';
  return list.map((r, i) => `<details ${i ? '' : 'open'} class="res"><summary>أسبوع ${N(dm(r.week))} إلى ${N(dm(add(r.week, 6)))} — <b>${r.winner === 'تعادل' ? 'تعادل' : 'الفائز: ' + esc(r.winner)}</b></summary>
  <table><thead><tr><th>الاسم</th><th class="num">النقاط</th><th class="num">كامل</th><th class="num">متوسط</th><th class="num">غرامات</th></tr></thead><tbody>${(r.rows || []).map((x, k) => `<tr><td>${k === 0 && r.winner !== 'تعادل' ? '🏆 ' : ''}${esc(x.name)}</td><td class="num">${N(x.total)}</td><td class="num">${N(x.full)}</td><td class="num">${N(x.mid)}</td><td class="num">${N(x.fines)}</td></tr>`).join('')}</tbody></table>
  <p class="note">مجموع الرهان والغرامات: ${N(r.pot)}</p></details>`).join('');
}

export const weekLabel = (ws) => `${N(dm(ws))} إلى ${N(dm(weekLast(ws)))}`;
export const dayLabel = (d) => `${esc(dn(d))} ${N(dm(d))}`;

// احتفال عند لمس شارة الفوز
const COLORS = ['#c8962e', '#0f5c5a', '#e0912f', '#ffffff', '#5fc4bd'];
if (typeof document !== 'undefined') document.addEventListener('click', (e) => {
  const w = e.target.closest && e.target.closest('.winner');
  if (!w) return;
  w.classList.remove('pop'); void w.offsetWidth; w.classList.add('pop');
  const r = w.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 28);
});
function burst(x, y, n, spread = 1) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.className = 'confetti';
    const a = Math.random() * Math.PI * 2, d = (60 + Math.random() * 90) * spread;
    p.style.cssText = `left:${x}px;top:${y}px;background:${COLORS[i % COLORS.length]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;--r:${Math.random() * 540}deg`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
  if (navigator.vibrate) try { navigator.vibrate([10, 40, 10]); } catch { /* لا شيء */ }
}

// احتفال بالنتيجة الكاملة: صورة أو فيديو مع عبارة تشجيعية، ويُغلق باللمس
export function celebrate({ img, video, title = '🎉 نتيجة كاملة!', text = 'ما شاء الله، بارك الله في همّتك' } = {}) {
  const box = document.createElement('div');
  box.className = 'celebrate';
  box.innerHTML = `<div class="cbox" role="dialog" aria-label="${esc(title)}">${video ? `<video src="${esc(video)}" autoplay muted playsinline loop></video>` : img ? `<img src="${esc(img)}" alt="">` : '<div class="cemoji">🏆</div>'}<h2>${esc(title)}</h2><p>${esc(text)}</p><button class="wide">الحمد لله</button></div>`;
  const close = () => box.remove();
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('button')) close(); });
  document.body.appendChild(box);
  const r = box.querySelector('.cbox').getBoundingClientRect();
  burst(innerWidth / 2, r.top + 40, 40, 1.6);
  setTimeout(() => burst(innerWidth / 2, r.top + r.height / 2, 30, 1.3), 450);
}

// الترتيب العام للتحدي كله: تشريفي بلا مبلغ
export function overallBoard(totals, weeksN) {
  const list = Object.values(totals).sort((a, b) => b.total - a.total);
  if (!list.length) return '';
  const tie = list.length > 1 && list[0].total === list[1].total;
  return `<section class="card"><h2>الترتيب العام <span class="pill">تشريفي</span></h2>
    <p class="note">مجموع النقاط في ${N(weeksN)} ${weeksN === 1 ? 'أسبوع' : 'أسابيع'} انتهت. فوز التحدي تشريفي بلا مبلغ.</p>
    <table><tbody>${list.map((p, i) => `<tr><td>${i === 0 && !tie ? '🎖️ ' : ''}${esc(p.name)}</td><td class="num"><b>${N(p.total)}</b> نقطة</td><td class="num">${N(p.wins)} ${p.wins === 1 ? 'أسبوع' : 'أسابيع'} فوز</td></tr>`).join('')}</tbody></table></section>`;
}
