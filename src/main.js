// الدخول والتوجيه حسب الدور
import { firebaseStore, mockStore } from './store.js';
import { startPlayer } from './player.js';
import { startAdmin } from './admin.js';
import { ADMIN_EMAIL, esc } from './util.js';
import { $, toast, errMsg } from './ui.js';

const params = new URLSearchParams(location.search);
const cfg = window.FIREBASE_CONFIG || {};
const isMock = params.has('mock') || !cfg.apiKey;
const store = isMock ? mockStore(params.get('mock') === 'admin') : firebaseStore(cfg);

const main = $('#main'), tabs = $('#tabs'), who = $('#who');
let stop = null;

if (isMock) document.body.insertAdjacentHTML('afterbegin', '<div class="mockbar">نسخة تجريبية: البيانات لا تُحفظ</div>');

store.onAuth((u) => {
  if (stop) { stop(); stop = null; }
  tabs.hidden = true; tabs.innerHTML = '';
  if (!u) { who.innerHTML = ''; return renderAuth(); }
  who.innerHTML = `<span>${esc(u.email)}</span><button class="ghost sm" id="out">خروج</button>`;
  $('#out').onclick = () => store.signOut();
  const admin = (u.email || '').toLowerCase() === ADMIN_EMAIL;
  if (admin && !u.emailVerified) return renderVerify(u);
  main.innerHTML = '<section class="card"><p>جارٍ التحميل…</p></section>';
  stop = admin ? startAdmin(store, u, main, tabs, cfg.projectId) : startPlayer(store, u, main);
});

function renderAuth(mode = 'in') {
  main.innerHTML = `<section class="card hero auth">
    <div class="seg"><button class="${mode === 'in' ? 'on' : ''}" data-m="in">دخول</button><button class="${mode === 'up' ? 'on' : ''}" data-m="up">حساب جديد</button></div>
    <form id="af" novalidate>
      ${mode === 'up' ? '<label for="an">اسمك في التحدي</label><input id="an" maxlength="40" autocomplete="nickname" required>' : ''}
      <label for="ae">البريد الإلكتروني</label><input id="ae" type="email" dir="ltr" autocomplete="email" required>
      <label for="ap">كلمة المرور</label><input id="ap" type="password" dir="ltr" autocomplete="${mode === 'up' ? 'new-password' : 'current-password'}" minlength="6" required>
      <div class="msg" id="am" role="alert"></div>
      <button type="submit" class="wide">${mode === 'up' ? 'إنشاء الحساب' : 'دخول'}</button>
      ${mode === 'in' ? '<button type="button" class="link" id="fp">نسيت كلمة المرور؟</button>' : ''}
    </form></section>`;
  for (const b of main.querySelectorAll('[data-m]')) b.onclick = () => renderAuth(b.dataset.m);
  const msg = (t) => ($('#am').textContent = t);
  $('#af').onsubmit = async (ev) => {
    ev.preventDefault();
    const e = $('#ae').value.trim(), p = $('#ap').value, n = mode === 'up' ? $('#an').value.trim() : '';
    if (mode === 'up' && !n) return msg('اكتب اسمك');
    if (!e || !p) return msg('اكتب البريد وكلمة المرور');
    const btn = ev.submitter || $('#af button[type=submit]'); btn.disabled = true; msg('');
    try { if (mode === 'up') await store.signUp(e, p, n); else await store.signIn(e, p); }
    catch (err) { msg(errMsg(err)); btn.disabled = false; }
  };
  const fp = $('#fp');
  if (fp) fp.onclick = async () => {
    const e = $('#ae').value.trim(); if (!e) return msg('اكتب بريدك أولًا');
    try { await store.resetPw(e); msg('أرسلنا رابط تغيير كلمة المرور إلى بريدك'); } catch (err) { msg(errMsg(err)); }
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

if ('serviceWorker' in navigator && !isMock && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
