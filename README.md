<<<<<<< HEAD
# jobTracker
=======
# jobTracker — Full‑Stack Job Application Tracker (Kanban + Analytics)

A production‑style, interview‑ready full‑stack app to track job applications with a **Kanban drag‑and‑drop board**, **analytics dashboard**, and **secure auth**.

**Stack**
- Frontend: React + Vite + TailwindCSS + @dnd-kit + Recharts
- Backend: Node.js + Express + MongoDB (Mongoose) + JWT + bcrypt
- Deploy: Render (API) + Render Static Site (UI) + MongoDB Atlas

---

## Features (what to demo in interviews)
- ✅ Register / Login (JWT)
- ✅ Kanban board: drag & drop jobs across **Applied → Interview → Offer → Rejected**
- ✅ Create / edit / delete jobs
- ✅ Filters + search
- ✅ Analytics: status counts + weekly trend charts
- ✅ Clean architecture + environment config + deploy instructions

---

## Local Setup (MongoDB local)

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm start
```

### 2) Frontend
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: http://localhost:5173  
Backend:  http://localhost:5000

---

## Run both together (optional)
From repo root:
```bash
npm install
npm run dev
```

---

## API (quick reference)

**Auth**
- `POST /api/auth/register` `{ email, password }`
- `POST /api/auth/login` `{ email, password }` → `{ token }`

**Jobs**
- `GET /api/jobs` (auth)
- `POST /api/jobs` (auth) `{ company, role, status?, link?, location?, salary?, notes? }`
- `PATCH /api/jobs/:id` (auth) partial update
- `DELETE /api/jobs/:id` (auth)

**Analytics**
- `GET /api/jobs/analytics` (auth) → status counts + weekly trend

---

## Architecture Diagram

```mermaid
flowchart LR
  U[User] -->|Browser| FE[React + Vite + Tailwind]
  FE -->|REST + JWT| API[Express API on Render]
  API -->|Mongoose| DB[(MongoDB Atlas / Local MongoDB)]
```

---

## Deployment (Render + MongoDB Atlas)

### A) MongoDB Atlas (free)
1. Create a cluster (M0 free tier).
2. Create a DB user + password.
3. Add your IP to Network Access (or allow from anywhere during testing).
4. Copy your connection string (URI). Example:
   `mongodb+srv://<user>:<pass>@cluster0.xyz.mongodb.net/jobtracker?retryWrites=true&w=majority`

### B) Deploy Backend to Render (Web Service)
- Create a new **Web Service** from your GitHub repo.
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables (Render → Environment):**
  - `PORT` = `5000` (Render sets internally; optional)
  - `MONGO_URI` = your Atlas URI
  - `JWT_SECRET` = a long random string
  - `CORS_ORIGIN` = your frontend URL (after frontend deploy), example: `https://jobtracker-frontend.onrender.com`

After deploy, note the backend URL (e.g., `https://jobtracker-api.onrender.com`).

### C) Deploy Frontend to Render (Static Site)
- Create a new **Static Site** from your GitHub repo.
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables**
  - `VITE_API_BASE` = your backend URL (e.g., `https://jobtracker-api.onrender.com`)

### D) CORS
Backend uses `CORS_ORIGIN` if set. In production, set it to your Render static site URL.

---

## Add this project into your existing repo

If you already have a repo and want to “load” this into it:

1. Copy folders:
   - `backend/`
   - `frontend/`
   - (optional) root `package.json` for `npm run dev` convenience
2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Set env files:
   - `backend/.env` from `backend/.env.example`
   - `frontend/.env` from `frontend/.env.example`
4. Run:
   ```bash
   cd backend && npm start
   cd ../frontend && npm run dev
   ```

---

## Resume bullets (copy/paste)
- Built an interview‑ready full‑stack **Job Application Tracker** with **React, TailwindCSS, Node.js/Express, and MongoDB**, featuring **JWT auth**, CRUD workflows, and production‑style architecture.
- Implemented a **Kanban drag‑and‑drop** pipeline (Applied/Interview/Offer/Rejected) with optimistic UI updates and persistent status sync via REST APIs.
- Delivered **analytics dashboards** (status distribution + weekly trends) using Recharts; documented deployment to **Render + MongoDB Atlas** with environment‑based configuration.
>>>>>>> 552b805 (Initial commit jobTracker)
