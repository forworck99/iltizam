# تحدي الالتزام (iltizam)

تطبيق ويب PWA لتحدٍّ أسبوعي بالنقاط: الإنجليزية، والذكر، والقيام، وقراءة البقرة.

- **الاستضافة**: GitHub Pages (الفرع main، المجلد root)
- **البيانات والدخول**: Firebase (Authentication بالبريد + Firestore)، الخطة المجانية
- **المشرف**: forworck56@gmail.com بعد تأكيد البريد، وكل من سواه متسابق

## البناء

```
npm install
npm run build   # يجمع src/ في app.js
```

للتجربة دون Firebase: افتح الصفحة مع `?mock` أو `?mock=admin`.

## البنية

- `src/main.js` الدخول والتوجيه، `src/store.js` Firebase ونسخة mock، `src/stats.js` حساب النقاط من السجل
- `src/player.js` واجهة المتسابق، `src/admin.js` لوحة التحكم، `src/ui.js` عناصر مشتركة
- `firestore.rules` قواعد الأمان: سجل «إضافة فقط» بوقت الخادم، والمتسابق لا يرى غيره
