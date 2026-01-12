# jobTracker — Full‑Stack Job Application Tracker (Kanban + Analytics)

A production‑style, a full‑stack app to track job applications with a **Kanban drag‑and‑drop board**, **analytics dashboard**, and **secure auth**.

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

