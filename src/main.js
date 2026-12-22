// الدخول والتوجيه حسب الدور
import { firebaseStore, mockStore } from './store.js';
import { ADMIN_EMAIL, esc, N, add } from './util.js';
import { currentWeek, withDefaults, BET_FIXED } from './stats.js';
import { $, toast, errMsg } from './ui.js';

const params = new URLSearchParams(location.search);
const cfg = window.FIREBASE_CONFIG || {};
const isMock = params.has('mock') || !cfg.apiKey;
const store = isMock ? mockStore(params.get('mock') === 'admin') : firebaseStore(cfg);

const main = $('#main'), tabs = $('#tabs'), who = $('#who');
let stop = null, gen = 0;

// شعار رهان الأسبوع: يراه كل من يفتح التطبيق، حتى قبل الدخول
{
  const ws = currentWeek(withDefaults({}));
  const fx = BET_FIXED.find(([d]) => ws <= d && add(ws, 7) > d);
  const top = document.querySelector('header.top');
  if (fx && top) top.insertAdjacentHTML('afterend', `<div class="betbar" role="note"><small>💰 رهان هذا الأسبوع</small><b>${N(fx[1] * 2)} أوقية</b><small>${N(fx[1])} أوقية لكل متسابق</small></div>`);
}

if (isMock) document.body.insertAdjacentHTML('afterbegin', '<div class="mockbar">نسخة تجريبية: البيانات لا تُحفظ</div>');

// شريط عدم الاتصال
const net = document.createElement('div');
net.className = 'offline'; net.setAttribute('role', 'status'); net.textContent = 'لا يوجد اتصال الآن، وما تحفظه يُرفع عند عودته';
document.body.appendChild(net);
const netUpd = () => { net.hidden = navigator.onLine !== false; };
addEventListener('online', netUpd); addEventListener('offline', netUpd); netUpd();

store.onAuth(async (u) => {
  const my = ++gen;
  if (stop) { stop(); stop = null; }
  tabs.hidden = true; tabs.innerHTML = '';
  if (!u) { who.innerHTML = ''; return renderAuth(); }
  who.innerHTML = `<span dir="ltr">${esc(u.email)}</span><button class="ghost sm" id="out">خروج</button>`;
  $('#out').onclick = () => store.signOut();
  const admin = (u.email || '').toLowerCase() === ADMIN_EMAIL;
  if (admin && !u.emailVerified) return renderVerify(u);
  main.innerHTML = '<section class="card skel"><div></div><div></div><div></div></section>';
  try {
    // يُحمَّل كود المشرف أو المتسابق عند الحاجة فقط
    const mod = admin ? await import('./admin.js') : await import('./player.js');
    if (my !== gen) return;
    stop = admin ? mod.startAdmin(store, u, main, tabs, cfg.projectId) : mod.startPlayer(store, u, main);
  } catch (e) {
    main.innerHTML = '<section class="card"><p>تعذّر تحميل التطبيق. تأكد من الاتصال.</p><button id="rl">إعادة المحاولة</button></section>';
    $('#rl').onclick = () => location.reload();
  }
});

function renderAuth(mode = 'in') {
  main.innerHTML = `<section class="card hero auth">
    <div class="seg"><button class="${mode === 'in' ? 'on' : ''}" data-m="in">دخول</button><button class="${mode === 'up' ? 'on' : ''}" data-m="up">حساب جديد</button></div>
    <form id="af" novalidate>
      ${mode === 'up' ? '<label for="an">اسمك في التحدي</label><input id="an" maxlength="40" autocomplete="nickname" required>' : ''}
      <label for="ae">البريد الإلكتروني</label><input id="ae" type="email" dir="ltr" autocomplete="email" required>
      <label for="ap">كلمة المرور</label><div class="pw"><input id="ap" type="password" dir="ltr" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" minlength="6" required><button type="button" class="ghost sm" id="sh" aria-label="إظهار كلمة المرور">إظهار</button></div>
      <div class="msg" id="am" role="alert"></div>
      <button type="submit" class="wide">${mode === 'up' ? 'إنشاء الحساب' : 'دخول'}</button>
      ${mode === 'in' ? '<button type="button" class="link" id="fp">نسيت كلمة المرور؟</button>' : '<p class="note">كلمة المرور 6 أحرف على الأقل، واحفظها عندك.</p>'}
    </form></section>`;
  for (const b of main.querySelectorAll('[data-m]')) b.onclick = () => renderAuth(b.dataset.m);
  const msg = (t) => ($('#am').textContent = t);
  $('#sh').onclick = () => { const p = $('#ap'); p.type = p.type === 'password' ? 'text' : 'password'; $('#sh').textContent = p.type === 'password' ? 'إظهار' : 'إخفاء'; };
  $('#af').onsubmit = async (ev) => {
    ev.preventDefault();
    const e = $('#ae').value.trim(), p = $('#ap').value, n = mode === 'up' ? $('#an').value.trim() : '';
    if (mode === 'up' && !n) return msg('اكتب اسمك');
    if (!e || !p) return msg('اكتب البريد وكلمة المرور');
    const btn = $('#af button[type=submit]'); btn.disabled = true; msg('');
    try { if (mode === 'up') await store.signUp(e, p, n); else await store.signIn(e, p); }
    catch (err) { msg(errMsg(err)); btn.disabled = false; }
  };
  const fp = $('#fp');
  if (fp) fp.onclick = async () => {
    const e = $('#ae').value.trim(); if (!e) return msg('اكتب بريدك أولًا');
    try { await store.resetPw(e); msg('أرسلنا رابط تغيير كلمة المرور إلى بريدك، وقد يصل إلى البريد المزعج'); } catch (err) { msg(errMsg(err)); }
  };
}

function renderVerify(u) {
  main.innerHTML = `<section class="card"><h2>أكّد بريدك</h2><p>لوحة التحكم تحتاج تأكيد البريد <b dir="ltr">${esc(u.email)}</b>. افتح الرسالة التي تصلك، ثم اضغط «أكّدت بريدي».</p>
    <div class="row"><button id="sv">إرسال رابط التأكيد</button><button class="ghost" id="rv">أكّدت بريدي</button></div></section>`;
  $('#sv').onclick = async () => { try { await store.sendVerify(); toast('أُرسل الرابط، وقد يصل إلى البريد المزعج'); } catch (e) { toast(errMsg(e)); } };
  $('#rv').onclick = async () => {
    const nu = await store.reloadUser();
    if (nu && nu.emailVerified) location.reload(); else toast('لم يُؤكَّد البريد بعد');
  };
}

// تحديث التطبيق: عند وصول نسخة جديدة يظهر زر للتحديث
if ('serviceWorker' in navigator && !isMock && location.protocol === 'https:') {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('./sw.js').then((reg) => setInterval(() => reg.update().catch(() => {}), 30 * 60e3)).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (had) toast('نسخة جديدة من التطبيق جاهزة', { label: 'تحديث', run: () => location.reload() });
  });
}
