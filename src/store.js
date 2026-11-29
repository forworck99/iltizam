// طبقة البيانات: Firebase، أو نسخة mock للتجربة (?mock)
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, sendEmailVerification, sendPasswordResetEmail,
} from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, collectionGroup, onSnapshot, setDoc, updateDoc, addDoc, serverTimestamp,
  query, where, Timestamp, deleteField,
} from 'firebase/firestore';

const evOf = (d) => {
  const x = d.data({ serverTimestamps: 'estimate' });
  return { id: d.id, type: x.type, date: x.date, v: x.v || {}, ts: x.ts ? x.ts.toMillis() : Date.now(), pending: !!(d.metadata && d.metadata.hasPendingWrites) };
};

const logOf = (d) => {
  const x = d.data({ serverTimestamps: 'estimate' });
  return { id: d.id, ws: d.ref.parent.parent.id, uid: x.uid, name: x.name || '', kind: x.kind || 'log', note: x.note || '', date: x.date, v: x.v || {}, ts: x.ts ? x.ts.toMillis() : Date.now(), pending: !!(d.metadata && d.metadata.hasPendingWrites) };
};
const decsOf = (docs) => { const o = {}; for (const d of docs) { const x = d.data(); const ws = d.ref.parent.parent.id; ((o[ws] ||= {})[x.uid || d.id] = x.days || {}); } return o; };

export function firebaseStore(config) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  auth.languageCode = 'ar';
  const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  const snapErr = (cb) => (e) => { console.warn(e); cb && cb(e); };
  return {
    kind: 'firebase',
    onAuth: (cb) => onAuthStateChanged(auth, (u) => cb(u && { uid: u.uid, email: u.email, emailVerified: u.emailVerified })),
    signIn: (e, p) => signInWithEmailAndPassword(auth, e, p),
    async signUp(email, pw, name) {
      const cred = await createUserWithEmailAndPassword(auth, email, pw);
      await setDoc(doc(db, 'users', cred.user.uid), { name, email, createdAt: serverTimestamp() });
    },
    signOut: () => signOut(auth),
    sendVerify: () => auth.currentUser && sendEmailVerification(auth.currentUser),
    async reloadUser() { if (auth.currentUser) { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); } return auth.currentUser && { uid: auth.currentUser.uid, email: auth.currentUser.email, emailVerified: auth.currentUser.emailVerified }; },
    resetPw: (e) => sendPasswordResetEmail(auth, e),

    watchConfig: (cb, err) => onSnapshot(doc(db, 'config', 'main'), (s) => cb(s.exists() ? s.data() : null), snapErr(err)),
    saveConfig: (c) => setDoc(doc(db, 'config', 'main'), c),
    watchResults: (cb, err) => onSnapshot(collection(db, 'results'), (s) => cb(s.docs.map((d) => d.data())), snapErr(err)),
    watchWeeks: (cb, err) => onSnapshot(collection(db, 'weeks'), (s) => { const o = {}; for (const d of s.docs) o[d.id] = d.data(); cb(o); }, snapErr(err)),
    saveWeek: (id, data) => setDoc(doc(db, 'weeks', id), data, { merge: true }),
    publishResult: (id, data) => setDoc(doc(db, 'results', id), data),

    watchMe: (uid, cb, err) => onSnapshot(doc(db, 'users', uid), (s) => cb(s.exists() ? s.data() : null), snapErr(err)),
    createMe: (uid, name, email) => setDoc(doc(db, 'users', uid), { name, email, createdAt: serverTimestamp() }),
    renameMe: (uid, name) => updateDoc(doc(db, 'users', uid), { name }),
    watchMyEvents: (uid, cb, err) => onSnapshot(collection(db, 'users', uid, 'events'), { includeMetadataChanges: true }, (s) => cb(s.docs.map(evOf)), snapErr(err)),
    addLog: (uid, date, v) => addDoc(collection(db, 'users', uid, 'events'), { type: 'log', date, v, ts: serverTimestamp() }),
    watchMyExcuses: (uid, cb, err) => onSnapshot(doc(db, 'excuses', uid), (s) => cb(s.exists() ? (s.data().d || {}) : {}), snapErr(err)),

    // الإصدار 3: التسجيلات داخل كل أسبوع، وقرارات المشرف
    watchMyLogs: (uid, cb, err) => onSnapshot(query(collectionGroup(db, 'logs'), where('uid', '==', uid)), { includeMetadataChanges: true }, (s) => cb(s.docs.map(logOf)), snapErr(err)),
    watchWeekLogs: (ws, cb, err) => onSnapshot(collection(db, 'weeks', ws, 'logs'), (s) => cb(s.docs.map(logOf)), snapErr(err)),
    watchMyDecisions: (uid, cb, err) => onSnapshot(query(collectionGroup(db, 'decisions'), where('uid', '==', uid)), (s) => cb(decsOf(s.docs)), snapErr(err)),
    watchWeekDecisions: (ws, cb, err) => onSnapshot(collection(db, 'weeks', ws, 'decisions'), (s) => cb(decsOf(s.docs)[ws] || {}), snapErr(err)),
    addLog2: (ws, data) => addDoc(collection(db, 'weeks', ws, 'logs'), Object.assign({}, data, { ts: serverTimestamp() })),
    // المشرف
    watchAllLogs: (cb, err) => onSnapshot(collectionGroup(db, 'logs'), (s) => cb(s.docs.map(logOf)), snapErr(err)),
    watchAllDecisions: (cb, err) => onSnapshot(collectionGroup(db, 'decisions'), (s) => cb(decsOf(s.docs)), snapErr(err)),
    setDecision: (ws, uid, date, dec) => setDoc(doc(db, 'weeks', ws, 'decisions', uid), { uid, days: { [date]: dec ? Object.assign({}, dec, { at: Date.now() }) : deleteField() } }, { merge: true }),
    migrateLog: (ws, ev, name) => setDoc(doc(db, 'weeks', ws, 'logs', ev.id), { uid: ev.uid, name: name || '', kind: 'log', date: ev.date, v: ev.v || {}, ts: Timestamp.fromMillis(ev.ts) }),
    watchUsers: (cb, err) => onSnapshot(collection(db, 'users'), (s) => cb(s.docs.map((d) => Object.assign({ id: d.id }, d.data()))), snapErr(err)),
    watchAllEvents: (cb, err) => onSnapshot(collectionGroup(db, 'events'), (s) => cb(s.docs.map((d) => Object.assign(evOf(d), { uid: d.ref.parent.parent.id }))), snapErr(err)),
    watchExcuses: (cb, err) => onSnapshot(collection(db, 'excuses'), (s) => { const o = {}; for (const d of s.docs) o[d.id] = d.data().d || {}; cb(o); }, snapErr(err)),
    setExcuses: (uid, d) => setDoc(doc(db, 'excuses', uid), { d }),
    setUserFlag: (uid, data) => updateDoc(doc(db, 'users', uid), data),
  };
}

// نسخة تجريبية في الذاكرة، لاختبار الواجهة دون Firebase
export function mockStore(asAdmin) {
  const S = { config: null, results: {}, weeks: {}, logs: [], decisions: {}, users: { p1: { name: 'متسابق تجريبي', email: 'p@x.com' }, p2: { name: 'متسابق ثانٍ', email: 'q@x.com' } }, events: [], excuses: {} };
  if (asAdmin) {
    // بيانات تجريبية للوحة المشرف: يوم مكتمل، وتصحيح معلق، وتسجيل متأخر
    const now = Date.now(), day = (n) => new Date(now - n * 864e5 - 8 * 3600e3).toISOString().slice(0, 10);
    const L = (uid, name, d, v, ts, kind = 'log', note = '') => S.logs.push({ id: 'l' + S.logs.length, ws: '2026-11-29', uid, name, kind, note, date: d, v, ts });
    L('p1', 'متسابق تجريبي', day(1), { en: 15, dh: 20, qi: 4, rd: 20 }, now - 30 * 3600e3);
    L('p1', 'متسابق تجريبي', day(1), { en: 30, dh: 40, qi: 8, rd: 40 }, now - 28 * 3600e3, 'fix', 'نسيت تسجيل القيام والقراءة');
    L('p2', 'متسابق ثانٍ', day(1), { en: 30, dh: 40, qi: 8, rd: 40 }, now - 30 * 3600e3);
  }
  const subs = new Set();
  const fire = () => setTimeout(() => subs.forEach((f) => f()), 0);
  const sub = (f) => { subs.add(f); setTimeout(f, 0); return () => subs.delete(f); };
  const me = asAdmin ? { uid: 'adm', email: 'forworck56@gmail.com', emailVerified: true } : { uid: 'p1', email: 'p@x.com', emailVerified: true };
  return {
    kind: 'mock', _S: S,
    onAuth: (cb) => { setTimeout(() => cb(me), 0); return () => {}; },
    signIn: async () => {}, signUp: async () => {}, signOut: async () => {}, sendVerify: async () => {}, reloadUser: async () => me, resetPw: async () => {},
    watchConfig: (cb) => sub(() => cb(S.config)),
    saveConfig: async (c) => { S.config = JSON.parse(JSON.stringify(c)); fire(); },
    watchResults: (cb) => sub(() => cb(Object.values(S.results))),
    publishResult: async (id, d) => { S.results[id] = d; fire(); },
    watchWeeks: (cb) => sub(() => cb(Object.assign({}, S.weeks))),
    saveWeek: async (id, d) => { S.weeks[id] = Object.assign({}, S.weeks[id], JSON.parse(JSON.stringify(d))); fire(); },
    watchMe: (uid, cb) => sub(() => cb(S.users[uid] || null)),
    createMe: async (uid, name, email) => { S.users[uid] = { name, email }; fire(); },
    renameMe: async (uid, name) => { S.users[uid].name = name; fire(); },
    watchMyEvents: (uid, cb) => sub(() => cb(S.events.filter((e) => e.uid === uid))),
    addLog: async (uid, date, v) => { S.events.push({ id: 'e' + S.events.length, uid, type: 'log', date, v, ts: Date.now() }); fire(); },
    watchMyExcuses: (uid, cb) => sub(() => cb(S.excuses[uid] || {})),
    watchMyLogs: (uid, cb) => sub(() => cb(S.logs.filter((e) => e.uid === uid))),
    watchWeekLogs: (ws, cb) => sub(() => cb(S.logs.filter((e) => e.ws === ws))),
    watchMyDecisions: (uid, cb) => sub(() => { const o = {}; for (const [ws, m] of Object.entries(S.decisions)) if (m[uid]) (o[ws] ||= {})[uid] = m[uid]; cb(o); }),
    watchWeekDecisions: (ws, cb) => sub(() => cb(S.decisions[ws] || {})),
    addLog2: async (ws, data) => { S.logs.push(Object.assign({ id: 'l' + S.logs.length, ws, kind: 'log', note: '' }, data, { ts: Date.now() })); fire(); },
    watchAllLogs: (cb) => sub(() => cb(S.logs.slice())),
    watchAllDecisions: (cb) => sub(() => cb(JSON.parse(JSON.stringify(S.decisions)))),
    setDecision: async (ws, uid, date, dec) => { const m = ((S.decisions[ws] ||= {})[uid] ||= {}); if (dec) m[date] = dec; else delete m[date]; fire(); },
    migrateLog: async () => {},
    watchUsers: (cb) => sub(() => cb(Object.entries(S.users).map(([id, u]) => Object.assign({ id }, u)))),
    watchAllEvents: (cb) => sub(() => cb(S.events.slice())),
    watchExcuses: (cb) => sub(() => cb(Object.assign({}, S.excuses))),
    setExcuses: async (uid, d) => { S.excuses[uid] = d; fire(); },
    setUserFlag: async (uid, d) => { Object.assign(S.users[uid], d); fire(); },
  };
}
