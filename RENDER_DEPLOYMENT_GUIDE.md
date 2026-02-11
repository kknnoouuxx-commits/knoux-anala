# 🚀 دليل النشر على Render - KNOUX Project Intelligence

## 📋 متطلبات النشر

- ✅ حساب GitHub (موجود: kknnoouuxx-commits/knoux-anala)
- ✅ حساب Render ([render.com](https://render.com))
- ✅ docker-compose.yml و render.yaml (موجودان)
- ✅ جميع الملفات config جاهزة

---

## 🔑 الخطوة 1: إنشاء حساب Render و الإعدادات الأولية

### 1.1 - إنشاء حساب Render
1. اذهب إلى [render.com](https://render.com)
2. اضغط "Get Started" → "Sign up with GitHub"
3. وافق على permissions (Render يحتاج access للـ repositories)

### 1.2 - ربط GitHub مع Render
- اذهب إلى **Dashboard** → **Settings** → **GitHub**
- اختر الـ organization أو الحساب الشخصي
- وافق على permissions

---

## 🗄️ الخطوة 2: إنشاء PostgreSQL Database

### 2.1 - إنشاء Database جديد
```
1. Click "New +" button → "PostgreSQL"
2. اختر هذه الإعدادات:
   - Name: knoux-db
   - Database: knoux
   - User: knoux
   - Region: Singapore (أقرب لـ MENA) أو Oregon
   - Plan: Starter ($15/month)
```

### 2.2 - احفظ البيانات:
```ini
POSTGRES_USER=knoux
POSTGRES_PASSWORD=[سيُعطيك كلمة مرور عشوائية - احفظها]
DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/knoux
```

---

## 🔴 الخطوة 3: إنشاء Redis Cache

### 3.1 - إنشاء Redis جديد
```
1. Click "New +" button → "Redis"
2. اختر هذه الإعدادات:
   - Name: knoux-redis
   - Region: Singapore أو Oregon
   - Plan: Starter (Free)
   - Eviction Policy: allkeys-lru
```

### 3.2 - احفظ البيانات:
```
REDIS_URL=[ستُعطيك URL - احفظها]
```

---

## 🔙 الخطوة 4: نشر Backend API

### 4.1 - إنشاء Web Service للـ Backend
```
1. Click "New +" button → "Web Service"
2. اختر "knoux-anala" repository
3. اضغط "Select" → choose branch: "main"
4. ملء الإعدادات:
   ```
   Name: knoux-backend
   Environment: Node
   Build Command: cd backend && npm install && npm run build
   Start Command: node dist/main
   ```
5. اختر الإعدادات:
   - Region: Singapore أو Oregon
   - Plan: Starter
```

### 4.2 - إضافة Environment Variables للـ Backend
```
في قسم "Environment" أضف:

NODE_ENV                  = production
PORT                      = 3001
DATABASE_URL              = [آخذ من PostgreSQL]
REDIS_URL                 = [آخذ من Redis]
JWT_SECRET                = [generate - يمكن يعطيك عشوائي]
GITHUB_CLIENT_ID          = [إذا كنت تستخدم GitHub OAuth]
GITHUB_CLIENT_SECRET      = [إذا كنت تستخدم GitHub OAuth]
WHATSAPP_PHONE_NUMBER     = +971503281920
NODE_OPTIONS              = --max-old-space-size=512
```

### 4.3 - Deploy Backend
- اضغط "Create Web Service"
- انتظر البناء والنشر (يستغرق 5-10 دقائق)
- ستحصل على URL مثل: `https://knoux-backend.onrender.com`

---

## 🎨 الخطوة 5: نشر Frontend

### 5.1 - إنشاء Static Site للـ Frontend
```
1. Click "New +" → "Static Site"
2. اختر "knoux-anala" repository
3. ملء الإعدادات:
   ```
   Name: knoux-frontend
   Root Directory: (اتركه فارغ)
   Build Command: npm install && npm run build
   Publish Directory: dist
   ```
```

### 5.2 - إضافة Environment Variables للـ Frontend
```
VITE_API_URL = https://knoux-backend.onrender.com/api
VITE_APP_NAME = KNOUX Project Intelligence
VITE_APP_VERSION = 1.0.0
```

### 5.3 - Deploy Frontend
- اضغط "Create Static Site"
- انتظر البناء والنشر (3-5 دقائق)
- ستحصل على URL مثل: `https://knoux-frontend.onrender.com`

---

## 🧪 الخطوة 6: الاختبار والتحقق

### 6.1 - اختبر Frontend
```
1. افتح: https://knoux-frontend.onrender.com
2. تحقق من:
   ✅ تحميل الصفحة الرئيسية
   ✅ ظهور الـ Splash Screen
   ✅ وجود أزرار WhatsApp والاتصال
   ✅ وظائف الـ demo mode
```

### 6.2 - اختبر Backend API
```
1. افتح في المتصفح:
   https://knoux-backend.onrender.com/api/status

2. يجب أن ترى response مثل:
   {
     "status": "ok",
     "version": "1.0.0"
   }
```

### 6.3 - اختبر Database Connection
```
1. في Render Dashboard، اذهب إلى Database → Query
2. جرب:
   SELECT * FROM information_schema.tables;
```

### 6.4 - اختبر الـ Analytics Dashboard
```
1. افتح: https://knoux-frontend.onrender.com
2. اضغط "جرب النسخة التجريبية"
3. يجب أن تظهر Dashboard كاملة مع:
   ✅ Project Summary
   ✅ Project DNA
   ✅ Project Score
   ✅ Progress Rings
   ✅ HeatMap
```

---

## 🔄 الخطوة 7: إعداد CI/CD قيد المراجعة

### 7.1 - GitHub Actions
```
المستودع فيه .github/workflows/ci-cd.yml
سيقوم تلقائياً بـ build وعمل tests على كل push
```

### 7.2 - Auto-Deploy من Render
```
Render يراقب الـ main branch
على كل push جديد، سيقوم بـ:
1. Build جديد
2. تشغيل tests (إن وجدت)
3. Deploy تلقائي
```

---

## 📊 الخطوة 8: المراقبة والـ Logs

### 8.1 - مراقبة Backend في Render
```
1. Dashboard → knoux-backend
2. اضغط "Logs"
3. شوف الـ build logs و runtime logs
```

### 8.2 - مراقبة Frontend في Render
```
1. Dashboard → knoux-frontend
2. اضغط "Build Logs"
3. شوف stage متى جرى البناء
```

### 8.3 - مراقبة Database
```
1. Dashboard → knoux-db
2. اضغط "Info" لشوف استهلاك الموارد
```

---

## 🆘 حل المشاكل الشائعة

### مشكلة: "Build failed"
```
الحل:
1. اذهب إلى Logs
2. شوف الـ error message
3. تأكد من:
   - package.json موجود
   - npm scripts صحيحة
   - environment variables موجودة
```

### مشكلة: "Database connection error"
```
الحل:
1. تأكد من DATABASE_URL صح
2. تحقق من الـ allowlist في PostgreSQL (Render يضيفه تلقائياً)
3. جرب في psql مباشرة
```

### مشكلة: "API endpoint doen't respond"
```
الحل:
1. افتح Backend logs
2. تأكد من port 3001 listening
3. تحقق من VITE_API_URL في Frontend (أنه يشير للـ Backend URL الصح)
```

### مشكلة: "npm install timeout"
```
الحل:
1. زيادة timeout في build command:
   npm install --prefer-offline && npm run build
2. أو استخدم pnpm في build command
```

---

## 💾 الخطوة 9: Backup و Recovery

### 9.1 - Backup Database
```
1. في Render Database:
   - اذهب إلى "Database" → "Backups"
   - اضغط "Download Backup" (CSV/SQL)
```

### 9.2 - Restore من Backup
```
1. اذهب إلى Query tab
2. اختر "Restore from backup"
3. اختر التاريخ
```

---

## 🎉 اكتمل! المشروع على الإنترنت

بعد اتباع الخطوات، سيكون لديك:

✅ **Frontend**: https://knoux-frontend.onrender.com  
✅ **Backend API**: https://knoux-backend.onrender.com/api  
✅ **Database**: PostgreSQL صالح على Render  
✅ **Redis Cache**: Cache موزع  
✅ **CI/CD**: نشر آلي على كل push  

---

## 📞 للدعم والمساعدة

- **الموقع**: https://knoux-frontend.onrender.com
- **WhatsApp**: +971 50 328 1920
- **البريد**: support@knoux.ai
- **GitHub Issues**: https://github.com/kknnoouuxx-commits/knoux-anala/issues

---

**آخر تحديث**: 11 فبراير 2026  
**الإصدار**: 1.0.0-production
