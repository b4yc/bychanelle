# Assets Fullstack Setup

This project now includes:

- Frontend routes under `/assets/*` in the Vite React app
- A separate Express API in `server/`
- PostgreSQL schema + seed scripts for assets

## 1) Frontend setup

From project root:

```bash
npm install
cp .env.example .env
```

`VITE_API_BASE_URL` defaults to `http://localhost:4000`.

## 2) Backend setup

From `server/`:

```bash
npm install
cp .env.example .env
```

Update `server/.env` with your PostgreSQL connection:

```env
DATABASE_URL=postgres://postgres:postgres@localhost:5432/bychanelle_assets
PORT=4000
CORS_ORIGIN=http://localhost:3000
```

## 3) Create database + run migrations

Create DB (example):

```bash
createdb bychanelle_assets
```

Then run:

```bash
cd server
npm run migrate
npm run seed
```

## 4) Run both apps

Terminal A (frontend):

```bash
cd /Users/bc/dev/bychanelle
npm run dev
```

Terminal B (backend):

```bash
cd /Users/bc/dev/bychanelle/server
npm run dev
```

## 5) Routes

- `/` - landing page
- `/dev` - existing portfolio page
- `/assets` - assets catalog page
- `/assets/:slug` - asset details
- `/assets/admin` - assets admin list
- `/assets/admin/new` - create asset
- `/assets/admin/:id/edit` - edit asset

## API Endpoints

- `GET /api/health`
- `GET /api/assets`
- `GET /api/assets/:slug`
- `GET /api/assets/id/:id`
- `POST /api/assets`
- `PUT /api/assets/:id`
- `DELETE /api/assets/:id`

## Deploy Notes

- Frontend can stay on Vercel.
- Backend should be deployed as a Node service (Render/Railway/Fly.io).
- Use managed PostgreSQL (Neon/Supabase/RDS/etc).
- Set production `VITE_API_BASE_URL` to your backend API origin.
