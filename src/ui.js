// عناصر واجهة مشتركة
import { esc, N, dm, dn, fmtTime } from './util.js';
import { LV } from './stats.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.className = 'show';
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.className = ''), 2600);
}

export const errMsg = (e) => {
  const c = (e && e.code) || '';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'البريد أو كلمة المرور غير صحيحة';
  if (c.includes('email-already-in-use')) return 'هذا البريد مسجّل من قبل، ادخل بدلًا من إنشاء حساب';
  if (c.includes('weak-password')) return 'كلمة المرور قصيرة، اجعلها 6 أحرف على الأقل';
  if (c.includes('invalid-email')) return 'البريد غير صحيح';
  if (c.includes('too-many-requests')) return 'محاولات كثيرة، انتظر قليلًا';
  if (c.includes('network')) return 'لا يوجد اتصال بالإنترنت';
  if (c.includes('permission-denied')) return 'لا تملك صلاحية لهذا';
  return 'حدث خطأ، حاول مرة أخرى';
};

// زر «اسحب للتأكيد» بدل الضغط، حتى لا يُحفظ شيء بالخطأ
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
      Promise.resolve(onDone()).finally(() => { el.classList.remove('busy'); r.disabled = false; reset(); });
    }
  });
  r.addEventListener('change', () => { if (+r.value < 96) reset(); });
}

export function levelPill(x) {
  if (x.ex) return '<span class="pill">عذر</span>';
  if (x.logged) return `<span class="pill l${x.s.l}">${LV[x.s.l]}</span>`;
  return x.pending ? '<span class="pill">لم يُسجَّل</span>' : '<span class="pill l0">لم يُسجَّل</span>';
}

export function weekTable(r, opts = {}) {
  const rows = r.rows.slice().reverse();
  if (!rows.length) return '<p class="note">لم يبدأ الأسبوع بعد.</p>';
  return `<table><thead><tr><th>اليوم</th><th>المستوى</th><th class="num">النقاط</th><th>ملاحظة</th>${opts.admin ? '<th></th>' : ''}</tr></thead><tbody>${rows.map((x) => `<tr>
    <td>${esc(dn(x.d))} ${N(dm(x.d))}</td><td>${levelPill(x)}</td><td class="num">${N(x.s.total)}</td>
    <td>${x.late ? '<span class="fine">متأخر</span> ' : ''}${x.below ? '<span class="fine">دون الأدنى</span> ' : ''}${x.fines ? `<span class="fine">غرامة ${N(x.fines)}</span> ` : ''}${opts.admin && x.edits ? `<span class="note">عُدّل ${N(x.edits)} مرة${x.ignored ? '، وتعديل بعد المهلة لم يُحتسب' : ''}</span>` : ''}${opts.admin && x.used ? `<br><span class="note">${esc(fmtTime(x.used.ts))}</span>` : ''}</td>
    ${opts.admin ? `<td><button class="ghost sm" data-exc="${esc(opts.uid)}" data-d="${esc(x.d)}">${x.ex ? 'إلغاء العذر' : 'عذر'}</button></td>` : ''}</tr>`).join('')}</tbody></table>`;
}

export function rulesCard(c) {
  return `<section class="card"><h2>المستويات والنقاط</h2><table><thead><tr><th>المهمة</th><th class="num">الأدنى</th><th class="num">المتوسط</th><th class="num">الكامل</th></tr></thead><tbody>${c.tasks.map((t) => `<tr><td>${esc(t.name)}<br><span class="note">${N(t.pts)} نقطة لكل ${N(t.per)} ${esc(t.unit)}</span></td><td class="num">${N(t.min)}</td><td class="num">${N(t.mid)}</td><td class="num">${N(t.full)}</td></tr>`).join('')}</tbody></table>
  <ul class="rules">
    <li>مكافأة المتوسط ${N(c.bonusMid)} نقطة، ومكافأة الكامل ${N(c.bonusFull)} نقطة، إذا بلغت كل المهام المستوى نفسه.</li>
    <li>اليوم يبدأ من صلاة الفجر إلى صلاة الفجر التالية، بتوقيت سياتل.</li>
    <li>غرامة النقص عن الأدنى: ${N(c.penMin)} عن كل يوم.</li>
    <li>غرامة التأخر: ${N(c.penLate)}، إذا لم يُسجَّل اليوم قبل فجر اليوم الذي بعد التالي.</li>
    <li>التعديل بعد المهلة لا يُحتسب، والمشرف يرى كل تعديل.</li>
    <li>النتائج يعلنها المشرف في نهاية الأسبوع.</li>
  </ul></section>`;
}

export function resultsCard(results) {
  const list = (results || []).slice().sort((a, b) => String(b.week).localeCompare(String(a.week)));
  if (!list.length) return '<section class="card"><h2>النتائج</h2><p class="note">تظهر النتائج هنا عندما يعلنها المشرف في نهاية الأسبوع.</p></section>';
  return `<section class="card"><h2>النتائج</h2>${list.map((r, i) => `<details ${i ? '' : 'open'}><summary>أسبوع ${N(dm(r.week))} — الفائز: ${esc(r.winner)}</summary>
  <table><thead><tr><th>الاسم</th><th class="num">النقاط</th><th class="num">كامل</th><th class="num">متوسط</th><th class="num">غرامات</th></tr></thead><tbody>${(r.rows || []).map((x) => `<tr><td>${esc(x.name)}</td><td class="num">${N(x.total)}</td><td class="num">${N(x.full)}</td><td class="num">${N(x.mid)}</td><td class="num">${N(x.fines)}</td></tr>`).join('')}</tbody></table>
  <p class="note">مجموع الرهان والغرامات: ${N(r.pot)}</p></details>`).join('')}</section>`;
}
