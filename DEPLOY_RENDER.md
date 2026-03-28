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

### Step 2: Database تم إنشاؤه بالفعل ✅
**البيانات:**
- **Hostname:** `dpg-d737ugpr0fns73fhhjcg-a`
- **Port:** `5432`
- **Database:** `csms_database`
- **Username:** `csms_database_user`
- **Internal URL:** `postgresql://csms_database_user:9mPIQhUwk4MApaBN5arXbcKEaZvJST2Q@dpg-d737ugpr0fns73fhhjcg-a/csms_database`
- **External URL:** `postgresql://csms_database_user:9mPIQhUwk4MApaBN5arXbcKEaZvJST2Q@dpg-d737ugpr0fns73fhhjcg-a.virginia-postgres.render.com/csms_database`

**استخدم الـ Internal URL للـ API service على Render**

### Step 3: إنشاء API Service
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
   DATABASE_URL=postgresql://csms_database_user:9mPIQhUwk4MApaBN5arXbcKEaZvJST2Q@dpg-d737ugpr0fns73fhhjcg-a/csms_database
   JWT_SECRET=[أي مفتاح قوي - مثل: your-super-secret-key-2024]
   PORT=10000
   ```

5. اضغط **Deploy**

### Step 4: إنشاء Frontend Service
كرر نفس الخطوات:
- **Build Command:**
  ```
  pnpm install && pnpm run build --filter @workspace/csms
  ```
- **Start Command:**
  ```
  pnpm run serve --filter @workspace/csms
  ```
- **Environment Variables:**
  ```
  NODE_ENV=production
  PORT=3000
  VITE_API_URL=[سيتم تحديثه في الخطوة التالية]
  ```

### Step 5: ربط Frontend مع API
1. بعد نشر كل service، احصل على الروابط:
   - API URL: `https://csms-api.onrender.com` (أو الاسم الي اخترته)
   - Frontend URL: `https://csms-frontend.onrender.com`

2. روح لـ Frontend service settings وأضف:
   ```
   VITE_API_URL=https://csms-api.onrender.com
   ```

3. اضغط **Redeploy** لـ Frontend

## الروابط بعد النشر
- Frontend: https://csms-frontend.onrender.com
- API: https://csms-api.onrender.com/api

## ملاحظات مهمة
- ⚠️ Update JWT_SECRET بقيمة آمنة على Render
- ⚠️ خذ backup من database قبل ما تحذف حاجة
- ⚠️ قد يأخذ 10-15 دقيقة لما يبدأ الـ build
- ⚠️ في Free plan، الـ services تثبط بعد 15 دقيقة بدون activity
