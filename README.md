# مؤسسة طيبة للنشر والتوزيع

موقع إلكتروني متطور لمؤسسة طيبة للنشر والتوزيع، مبني باستخدام Next.js 15 مع واجهة مستخدم عربية جميلة وتفاعلية.

## ✨ المميزات

- 🎨 تصميم عصري وجذاب باللغة العربية
- 📚 إدارة الكتب والتصنيفات
- 🛒 سلة تسوق تفاعلية
- 🔐 نظام تسجيل دخول آمن
- 📱 متجاوب مع جميع الأجهزة
- ⚡ أداء محسن للسرعة
- 🎭 تأثيرات بصرية متقدمة
- 🔍 بحث متقدم في الكتب

## 🚀 التحسينات المطبقة للأداء

### تحسينات الصور
- استخدام `next/image` بدلاً من `<img>` العادية
- تحسين أحجام الصور تلقائياً
- دعم تنسيقات WebP و AVIF
- Lazy loading للصور
- تحسين cache للصور

### تحسينات الخطوط
- تحسين تحميل الخطوط العربية
- استخدام `font-display: swap`
- Preload للخطوط المهمة

### تحسينات Next.js
- تحسين bundle splitting
- تحسين package imports
- إزالة console logs في الإنتاج
- تحسين CSS optimization

### تحسينات Vercel
- إعدادات cache محسنة
- headers أمان محسنة
- تحسين routing

## 🛠️ التقنيات المستخدمة

- **Frontend**: Next.js 15, React 19, Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Image Storage**: Cloudinary
- **Deployment**: Vercel

## 📦 التثبيت والتشغيل

### المتطلبات
- Node.js 18 أو أحدث
- npm 8 أو أحدث

### خطوات التثبيت

1. **استنساخ المشروع**
```bash
git clone <repository-url>
cd my-books-next
```

2. **تثبيت التبعيات**
```bash
npm install
```

3. **إعداد متغيرات البيئة**
```bash
cp .env.example .env.local
```
قم بتعبئة متغيرات Firebase في ملف `.env.local`

4. **تشغيل المشروع محلياً**
```bash
npm run dev
```

5. **بناء المشروع للإنتاج**
```bash
npm run build
```

## 🚀 النشر على Vercel

### الطريقة الأولى: النشر المباشر

1. **إنشاء حساب على Vercel**
   - اذهب إلى [vercel.com](https://vercel.com)
   - سجل حساب جديد أو سجل دخول

2. **ربط المشروع**
   - اضغط على "New Project"
   - اختر GitHub repository
   - اضغط "Import"

3. **إعداد متغيرات البيئة**
   - في إعدادات المشروع على Vercel
   - اذهب إلى "Environment Variables"
   - أضف جميع متغيرات Firebase

4. **النشر**
   - اضغط "Deploy"
   - انتظر حتى يكتمل البناء

### الطريقة الثانية: استخدام Vercel CLI

1. **تثبيت Vercel CLI**
```bash
npm i -g vercel
```

2. **تسجيل الدخول**
```bash
vercel login
```

3. **النشر**
```bash
vercel --prod
```

### إعدادات Vercel الموصى بها

- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

## 🔧 أوامر مفيدة

```bash
# تشغيل في وضع التطوير
npm run dev

# بناء المشروع
npm run build

# تشغيل في وضع الإنتاج
npm start

# فحص الأخطاء
npm run lint

# تحليل حجم الحزم
npm run analyze

# بناء للإنتاج
npm run build:prod
```

## 📊 تحسينات الأداء المطبقة

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: محسن عبر تحسين الصور
- **FID (First Input Delay)**: محسن عبر تحسين JavaScript
- **CLS (Cumulative Layout Shift)**: محسن عبر تحديد أحجام الصور

### تحسينات إضافية
- تحسين cache headers
- تحسين bundle splitting
- تحسين font loading
- تحسين image optimization
- تحسين CSS delivery

## 🔒 الأمان

- HTTPS إجباري
- Headers أمان محسنة
- Content Security Policy
- XSS Protection
- Frame Options

## 📱 التوافق

- ✅ Chrome (أحدث إصدار)
- ✅ Firefox (أحدث إصدار)
- ✅ Safari (أحدث إصدار)
- ✅ Edge (أحدث إصدار)
- ✅ Mobile browsers

## 🤝 المساهمة

نرحب بالمساهمات! يرجى اتباع الخطوات التالية:

1. Fork المشروع
2. إنشاء branch جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى Branch (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](LICENSE) للتفاصيل.

## 📞 التواصل

- **الموقع**: [مؤسسة طيبة للنشر والتوزيع](https://your-domain.vercel.app)
- **واتساب**: +201091848808
- **البريد الإلكتروني**: info@tiba-books.com

---

**ملاحظة**: تأكد من إعداد جميع متغيرات البيئة المطلوبة قبل النشر على Vercel.
