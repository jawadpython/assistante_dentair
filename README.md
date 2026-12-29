# SYNET Formation — Assistante Dentaire Professionnelle

Landing page Next.js en arabe/darija RTL. Le formulaire enregistre les demandes
dans Firebase Firestore, puis ouvre WhatsApp avec les informations saisies.

## Démarrage local

```bash
npm install
npm run dev
```

## إعداد Firebase

إعداد Firebase Web App موجود في `src/lib/firebase/client.ts`. هذه القيم عامة.
أنشئ/فعّل Cloud Firestore ثم انشر `firestore.rules` من Firebase Console أو شغّل:

```bash
firebase deploy --only firestore:rules
```

يستطيع الزوار إنشاء تسجيل مطابق للتحقق، وقراءة جميع التسجيلات؛ التعديل والحذف
ممنوعان من المتصفح.

## صفحة التسجيلات — تنبيه الخصوصية

`/registrations` مفتوحة بدون تسجيل دخول أو رمز. أي شخص يصل إلى الصفحة يستطيع
مشاهدة أسماء المسجلين وأرقام هواتفهم وأعمارهم ومستواهم الدراسي ومدنهم. كما يمكن قراءة البيانات
مباشرة من Firestore؛ منع فهرسة الصفحة في محركات البحث لا يحمي البيانات.

إذا لم يعد عرض بيانات المتقدمين للعموم مناسباً، غيّر قاعدة Firestore إلى منع
`get` و`list` وأعد إضافة وسيلة حماية قبل نشر معلوماتهم.

مسارات `/admin` القديمة الخاصة بـ Supabase منفصلة ولا تستخدمها استمارة Firebase
أو صفحة `/registrations`.

## الفحوصات

```bash
npm run typecheck
npm run lint
npm run build
```
