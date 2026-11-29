// طبقة البيانات: Firebase، أو نسخة mock للتجربة (?mock)
import { initializeApp } from 'firebase/app';
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, sendEmailVerification, sendPasswordResetEmail,
} from 'firebase/auth';
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, collection, collectionGroup, onSnapshot, setDoc, updateDoc, addDoc, serverTimestamp,
} from 'firebase/firestore';

const evOf = (d) => {
  const x = d.data({ serverTimestamps: 'estimate' });
  return { id: d.id, type: x.type, date: x.date, v: x.v || {}, ts: x.ts ? x.ts.toMillis() : Date.now(), pending: !!(d.metadata && d.metadata.hasPendingWrites) };
};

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
    saveWeek: (id, data) => setDoc(doc(db, 'weeks', id), data),
    publishResult: (id, data) => setDoc(doc(db, 'results', id), data),

    watchMe: (uid, cb, err) => onSnapshot(doc(db, 'users', uid), (s) => cb(s.exists() ? s.data() : null), snapErr(err)),
    createMe: (uid, name, email) => setDoc(doc(db, 'users', uid), { name, email, createdAt: serverTimestamp() }),
    renameMe: (uid, name) => updateDoc(doc(db, 'users', uid), { name }),
    watchMyEvents: (uid, cb, err) => onSnapshot(collection(db, 'users', uid, 'events'), { includeMetadataChanges: true }, (s) => cb(s.docs.map(evOf)), snapErr(err)),
    addLog: (uid, date, v) => addDoc(collection(db, 'users', uid, 'events'), { type: 'log', date, v, ts: serverTimestamp() }),
    watchMyExcuses: (uid, cb, err) => onSnapshot(doc(db, 'excuses', uid), (s) => cb(s.exists() ? (s.data().d || {}) : {}), snapErr(err)),

    // المشرف
    watchUsers: (cb, err) => onSnapshot(collection(db, 'users'), (s) => cb(s.docs.map((d) => Object.assign({ id: d.id }, d.data()))), snapErr(err)),
    watchAllEvents: (cb, err) => onSnapshot(collectionGroup(db, 'events'), (s) => cb(s.docs.map((d) => Object.assign(evOf(d), { uid: d.ref.parent.parent.id }))), snapErr(err)),
    watchExcuses: (cb, err) => onSnapshot(collection(db, 'excuses'), (s) => { const o = {}; for (const d of s.docs) o[d.id] = d.data().d || {}; cb(o); }, snapErr(err)),
    setExcuses: (uid, d) => setDoc(doc(db, 'excuses', uid), { d }),
    setUserFlag: (uid, data) => updateDoc(doc(db, 'users', uid), data),
  };
}

// نسخة تجريبية في الذاكرة، لاختبار الواجهة دون Firebase
export function mockStore(asAdmin) {
  const S = { config: null, results: {}, weeks: {}, users: { p1: { name: 'متسابق تجريبي', email: 'p@x.com' }, p2: { name: 'متسابق ثانٍ', email: 'q@x.com' } }, events: [], excuses: {} };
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
    saveWeek: async (id, d) => { S.weeks[id] = JSON.parse(JSON.stringify(d)); fire(); },
    watchMe: (uid, cb) => sub(() => cb(S.users[uid] || null)),
    createMe: async (uid, name, email) => { S.users[uid] = { name, email }; fire(); },
    renameMe: async (uid, name) => { S.users[uid].name = name; fire(); },
    watchMyEvents: (uid, cb) => sub(() => cb(S.events.filter((e) => e.uid === uid))),
    addLog: async (uid, date, v) => { S.events.push({ id: 'e' + S.events.length, uid, type: 'log', date, v, ts: Date.now() }); fire(); },
    watchMyExcuses: (uid, cb) => sub(() => cb(S.excuses[uid] || {})),
    watchUsers: (cb) => sub(() => cb(Object.entries(S.users).map(([id, u]) => Object.assign({ id }, u)))),
    watchAllEvents: (cb) => sub(() => cb(S.events.slice())),
    watchExcuses: (cb) => sub(() => cb(Object.assign({}, S.excuses))),
    setExcuses: async (uid, d) => { S.excuses[uid] = d; fire(); },
    setUserFlag: async (uid, d) => { Object.assign(S.users[uid], d); fire(); },
  };
}
