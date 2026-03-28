# Deploy to Render.com

## Prerequisites
- GitHub account (بتوع لينك المستودع)
- Render.com account

## خطوات النشر

### Step 1: ادفع البيانات على GitHub
```bash
git add .
git commit -m "Add Render deployment configuration"
git push origin main
```

### Step 2: إنشاء Database على Render
1. ادخل https://render.com/dashboard
2. اضغط **New +** → **PostgreSQL**
3. امسح الاسم: `csms-db`
4. اختر **Free** plan
5. اضغط **Create Database**
6. انتظر لما تنتهي (قد تأخذ وقت)
7. احفظ `Internal Database URL` - هتحتاجها

### Step 3: إنشاء Web Services
1. اضغط **New +** → **Web Service**
2. اختر GitHub Repository (Waelalla-System-Manager-CSMS)
3. في قسم "Build & Deploy":
   - **Build Command:**
     ```
     pnpm install && pnpm run build --filter @workspace/api-server
     ```
   - **Start Command:**
     ```
     node --enable-source-maps ./artifacts/api-server/dist/index.mjs
     ```
   - **Root Directory:** (اتركه فارغ)

4. في Environment Variables أضف:
   ```
   NODE_ENV=production
   DATABASE_URL=[paste الـ URL من step 2]
   JWT_SECRET=[أي مفتاح قوي]
   PORT=10000
   ```

5. اضغط **Deploy** (أول service)
6. كرر نفس الخطوات لـ Frontend:
   - **Build Command:**
     ```
     pnpm install && pnpm run build --filter @workspace/csms
     ```
   - **Start Command:**
     ```
     pnpm run serve --filter @workspace/csms
     ```

### Step 4: ربط Frontend مع API
1. بعد نشر كل service، روح settings
2. في CSMS Frontend، أضف:
   ```
   VITE_API_URL=[paste URL من API service]
   ```

### Step 5: Database Migration (اختياري)
لو حتحتاج تشغل schema أو seed data:
```bash
pnpm --filter @workspace/db run push
```

## الروابط بعد النشر
- Frontend: https://csms-frontend.onrender.com
- API: https://csms-api.onrender.com/api

## ملاحظات مهمة
- ⚠️ Update JWT_SECRET بقيمة آمنة على Render
- ⚠️ خذ backup من database قبل ما تحذف حاجة
- ⚠️ قد يأخذ 10-15 دقيقة لما يبدأ الـ build
- ⚠️ في Free plan، الـ services تثبط بعد 15 دقيقة بدون activity
