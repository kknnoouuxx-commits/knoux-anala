# ⚡ اختبار سريع على الآلة المحلية - KNOUX

## 🐳 استخدام Docker Compose (الطريقة السهلة)

### المتطلبات:

- ✅ Docker Desktop installed
- ✅ docker-compose موجود

### الخطوات:

```bash
# 1. اذهب للمجلد الرئيسي
cd d:\k7\app

# 2. أنشئ env file من المثال
Copy-Item .env.example .env

# 3. شغّل docker-compose
docker-compose up -d

# 4. انتظر 30-60 ثانية للبناء والتشغيل

# 5. افتح المتصفح:
# - Frontend: http://localhost:5173
# - Backend: http://localhost:3001/api/status
# - Database: postgres://postgres:password@localhost:5432/knoux
```

---

## ✅ التحقق من أن كل شيء يعمل

```bash
# 1. تحقق من الـ containers
docker-compose ps

# يجب ترى:
# frontend - Up
# backend - Up
# postgres - Up
# redis - Up

# 2. اختبر Frontend
curl http://localhost:5173

# 3. اختبر Backend API
curl http://localhost:3001/api/status

# 4. اختبر Database
psql -h localhost -U postgres -d knoux
```

---

## 🛑 لإيقاف المشروع

```bash
docker-compose down

# لحذف جميع البيانات (volumes)
docker-compose down -v
```

---

## 📊 مشاهدة الـ Logs

```bash
# جميع الخدمات
docker-compose logs -f

# فقط Backend
docker-compose logs -f backend

# فقط Frontend
docker-compose logs -f frontend

# فقط Database
docker-compose logs -f postgres
```

---

## 🔧 الآن جاهز للنشر على Render!

بعد التحقق من أن كل شيء يعمل محلياً، اتبع: **RENDER_DEPLOYMENT_GUIDE.md**
