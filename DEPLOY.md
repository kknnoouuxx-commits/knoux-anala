# 🚀 دليل النشر الكامل على Render

## ✅ المتطلبات الأساسية
- حساب GitHub
- حساب Render (مجاني: https://render.com)
- Git مثبت على جهازك

---

## 📦 الخطوة 1: رفع المشروع إلى GitHub

### 1.1 إنشاء مستودع جديد
```bash
# في مجلد المشروع d:\k7\app
git init
git add .
git commit -m "Initial commit: KNOUX Project Intelligence"
```

### 1.2 ربط بـ GitHub
```bash
# أنشئ مستودع جديد على GitHub باسم: knoux-project-intelligence
# ثم نفذ:
git remote add origin https://github.com/YOUR_USERNAME/knoux-project-intelligence.git
git branch -M main
git push -u origin main
```

---

## 🌐 الخطوة 2: النشر على Render

### 2.1 إنشاء قاعدة البيانات PostgreSQL
1. اذهب إلى: https://dashboard.render.com/new/database
2. اختر:
   - **Name**: `knoux-db`
   - **Database**: `knoux`
   - **User**: `knoux`
   - **Region**: Oregon (US West)
   - **Plan**: Free
3. اضغط **Create Database**
4. احفظ **Internal Database URL** (ستحتاجه لاحقاً)

### 2.2 إنشاء Redis Cache
1. اذهب إلى: https://dashboard.render.com/new/redis
2. اختر:
   - **Name**: `knoux-redis`
   - **Region**: Oregon (US West)
   - **Plan**: Free
3. اضغط **Create Redis**
4. احفظ **Internal Redis URL**

### 2.3 نشر Backend API
1. اذهب إلى: https://dashboard.render.com/create?type=web
2. اختر **Build and deploy from a Git repository**
3. اربط حساب GitHub واختر مستودع `knoux-project-intelligence`
4. املأ التفاصيل:
   - **Name**: `knoux-backend`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`
   - **Plan**: Free

5. أضف Environment Variables:
   ```
   NODE_ENV=production
   PORT=3001
   DATABASE_URL=[الصق Internal Database URL من الخطوة 2.1]
   REDIS_URL=[الصق Internal Redis URL من الخطوة 2.2]
   JWT_SECRET=[أي نص عشوائي طويل، مثال: knoux-secret-2024-xyz-abc-123]
   GITHUB_CLIENT_ID=[اختياري - للـ OAuth]
   GITHUB_CLIENT_SECRET=[اختياري - للـ OAuth]
   ```

6. اضغط **Create Web Service**
7. انتظر حتى ينتهي البناء (5-10 دقائق)
8. احفظ الرابط: `https://knoux-backend.onrender.com`

### 2.4 نشر Frontend
1. اذهب إلى: https://dashboard.render.com/create?type=static
2. اختر نفس المستودع `knoux-project-intelligence`
3. املأ التفاصيل:
   - **Name**: `knoux-frontend`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Root Directory**: (اتركه فارغاً)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

4. أضف Environment Variable:
   ```
   VITE_API_URL=https://knoux-backend.onrender.com/api
   ```

5. اضغط **Create Static Site**
6. انتظر حتى ينتهي البناء
7. احفظ الرابط: `https://knoux-frontend.onrender.com`

---

## ✅ الخطوة 3: التحقق من النشر

### 3.1 اختبار Backend
افتح: `https://knoux-backend.onrender.com/api`
يجب أن ترى: `{"message":"KNOUX API is running"}`

### 3.2 اختبار Frontend
افتح: `https://knoux-frontend.onrender.com`
يجب أن ترى:
- ✅ Splash Screen
- ✅ Landing Page
- ✅ Dashboard يعمل

### 3.3 اختبار التكامل
1. اضغط "جرب النسخة التجريبية"
2. يجب أن يظهر Dashboard مع بيانات تجريبية
3. اختبر WhatsApp Button (يجب أن يفتح WhatsApp)

---

## 🔧 الخطوة 4: إعداد قاعدة البيانات

### 4.1 تشغيل Migrations
```bash
# اتصل بـ Backend Shell على Render:
# Dashboard → knoux-backend → Shell

# ثم نفذ:
npm run typeorm migration:run
```

### 4.2 إنشاء مستخدم Admin (اختياري)
```bash
# في Backend Shell:
npm run seed:admin
```

---

## 🎯 الخطوة 5: تفعيل الميزات المتقدمة

### 5.1 GitHub OAuth (اختياري)
1. اذهب إلى: https://github.com/settings/developers
2. أنشئ OAuth App جديد:
   - **Application name**: KNOUX Project Intelligence
   - **Homepage URL**: `https://knoux-frontend.onrender.com`
   - **Authorization callback URL**: `https://knoux-backend.onrender.com/api/integrations/github/callback`
3. احفظ **Client ID** و **Client Secret**
4. أضفهم في Environment Variables للـ Backend على Render

### 5.2 WhatsApp Business API (اختياري)
- الرقم الحالي (+971503281920) يعمل مع WhatsApp Web
- للتكامل الكامل: https://business.whatsapp.com

---

## 📊 الخطوة 6: المراقبة والصيانة

### 6.1 Logs
- Backend Logs: `Dashboard → knoux-backend → Logs`
- Frontend Logs: `Dashboard → knoux-frontend → Logs`

### 6.2 Auto-Deploy
- كل `git push` إلى `main` سيُنشر تلقائياً
- يمكنك تعطيل Auto-Deploy من Settings

### 6.3 Custom Domain (اختياري)
1. اشترِ دومين (مثال: knoux.ai)
2. في Render Dashboard → Settings → Custom Domain
3. أضف DNS Records حسب التعليمات

---

## 🚨 حل المشاكل الشائعة

### المشكلة: Backend لا يعمل
**الحل**:
1. تحقق من Logs
2. تأكد من `DATABASE_URL` صحيح
3. تأكد من `PORT=3001`

### المشكلة: Frontend لا يتصل بـ Backend
**الحل**:
1. تحقق من `VITE_API_URL` في Frontend Environment Variables
2. تأكد من Backend يعمل أولاً
3. افتح Browser Console وابحث عن CORS errors

### المشكلة: Database Connection Failed
**الحل**:
1. تحقق من PostgreSQL Database يعمل
2. تأكد من `DATABASE_URL` صحيح
3. جرب Restart Backend Service

---

## 📞 الدعم

- **WhatsApp**: +971 50 328 1920
- **Email**: support@knoux.ai
- **GitHub Issues**: https://github.com/YOUR_USERNAME/knoux-project-intelligence/issues

---

## 🎉 تهانينا!

تطبيق KNOUX الآن مُنشر ويعمل على Render! 🚀

**الروابط النهائية**:
- Frontend: `https://knoux-frontend.onrender.com`
- Backend API: `https://knoux-backend.onrender.com/api`
- Database: `knoux-db.render.com`

---

## 📝 ملاحظات مهمة

### Free Plan Limitations
- Backend ينام بعد 15 دقيقة من عدم النشاط
- أول طلب بعد النوم يأخذ 30-60 ثانية
- 750 ساعة مجانية شهرياً

### للترقية إلى Paid Plan
- **Starter Plan**: $7/شهر (لا ينام، أسرع)
- **Standard Plan**: $25/شهر (موارد أكثر)

---

**آخر تحديث**: 2024
**الإصدار**: 1.0.0
