# TuitionMS Backend API

Plain Node.js + Express server. Deploy this ONCE — all 3 frontend apps (admin, teacher, student) connect to this same API.

---

## Deploy on Render (Recommended — simplest)

1. Upload this folder to a GitHub repo (just this `backend` folder's contents, at the repo root)
2. Go to [render.com](https://render.com) → Sign up with GitHub
3. **New** → **Web Service** → connect your repo
4. Settings:
   - **Root Directory:** leave blank (this IS the root)
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
5. **Environment Variables** — add:
   ```
   NODE_ENV       = production
   MONGO_URI      = your MongoDB Atlas connection string
   JWT_SECRET     = any long random string
   JWT_EXPIRES_IN = 7d
   ```
6. Click **Deploy**
7. Copy your URL: `https://your-backend.onrender.com`

**Test it:** open `https://your-backend.onrender.com/api/health` → should show `{"status":"ok"}`

---

## Seed demo accounts (run once)

```bash
npm install
MONGO_URI="your_atlas_string" node seed.js
```

Creates:
```
admin@tuition.com   / password123
teacher@tuition.com / password123
student@tuition.com / password123
```

---

## Run locally

```bash
npm install
npm start
```
→ http://localhost:5000

---

## Important — Copy your backend URL

Once deployed, you need this URL for all 3 frontend apps:
```
https://your-backend.onrender.com/api
```
Paste this into each frontend's `VITE_API_URL` environment variable.
