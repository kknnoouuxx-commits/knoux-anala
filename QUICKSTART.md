# 🚀 KNOUX - Quick Start

## النشر السريع على Render (5 دقائق)

### 1️⃣ رفع إلى GitHub
```bash
git init
git add .
git commit -m "KNOUX Project"
git remote add origin https://github.com/YOUR_USERNAME/knoux.git
git push -u origin main
```

### 2️⃣ إنشاء الخدمات على Render

#### PostgreSQL Database
- اذهب: https://dashboard.render.com/new/database
- Name: `knoux-db`
- احفظ Internal Database URL

#### Redis Cache
- اذهب: https://dashboard.render.com/new/redis
- Name: `knoux-redis`
- احفظ Internal Redis URL

#### Backend API
- اذهب: https://dashboard.render.com/create?type=web
- Repository: اختر مستودعك
- Root Directory: `backend`
- Build: `npm install && npm run build`
- Start: `npm run start:prod`
- Environment Variables:
  ```
  NODE_ENV=production
  DATABASE_URL=[من الخطوة السابقة]
  REDIS_URL=[من الخطوة السابقة]
  JWT_SECRET=knoux-secret-2024
  ```

#### Frontend
- اذهب: https://dashboard.render.com/create?type=static
- Repository: نفس المستودع
- Build: `npm install && npm run build`
- Publish: `dist`
- Environment Variables:
  ```
  VITE_API_URL=https://knoux-backend.onrender.com/api
  ```

### 3️⃣ انتهى! 🎉

افتح: `https://knoux-frontend.onrender.com`

---

## التشغيل المحلي

```bash
# Frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run start:dev

# Docker
docker-compose up
```

---

## 📞 الدعم
WhatsApp: +971 50 328 1920
