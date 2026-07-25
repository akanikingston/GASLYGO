# GASLY Backend Setup

The GASLY backend is implemented with **Next.js Route Handlers**, **PostgreSQL**, and **Drizzle ORM**.

## 1. Configure environment variables

Copy the template into your local environment file:

```bash
cp .env.example .env
```

Set these values:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
GASLY_ADMIN_API_KEY=your-long-random-admin-secret
```

`GASLY_ADMIN_API_KEY` is server-side only. Do **not** prefix it with `NEXT_PUBLIC_`.

## 2. Install and run locally

```bash
npm install
npx drizzle-kit push
npm run dev
```

Open the app at:

```text
http://localhost:3000
```

Open the API guide at:

```text
http://localhost:3000/backend
```

## 3. Seed starter backend data

After the database schema is pushed, initialize starter GASLY users, stations, riders, orders, activity logs, and platform settings:

```bash
curl -X POST http://localhost:3000/api/v1/setup \
  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"
```

The setup endpoint is idempotent: it keeps existing data if the backend is already initialized.

## 4. API endpoints

Public endpoints:

```text
GET /api/v1/health
GET /api/v1/docs
```

Protected Super Admin endpoints:

```text
GET   /api/v1/overview
GET   /api/v1/users?role=customer&status=active&q=adeola
PATCH /api/v1/users/:publicId
GET   /api/v1/orders?status=refilling
POST  /api/v1/setup
```

Pass the key either as a header:

```bash
-H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"
```

or as Bearer authentication:

```bash
-H "Authorization: Bearer $GASLY_ADMIN_API_KEY"
```

Example — monitor all active riders:

```bash
curl "http://localhost:3000/api/v1/users?role=rider&status=active" \
  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"
```

Example — suspend an account:

```bash
curl -X PATCH "http://localhost:3000/api/v1/users/RID-2364" \
  -H "Content-Type: application/json" \
  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY" \
  -d '{"status":"suspended"}'
```

## Production checklist

1. Use a managed PostgreSQL database (Railway, Supabase, Neon, or AWS RDS).
2. Set `DATABASE_URL` and `GASLY_ADMIN_API_KEY` in your host’s server environment variables.
3. Run `npx drizzle-kit push` against the production database during deployment or through CI.
4. Replace the API-key guard with authenticated user sessions and role-based access control before giving staff access.
5. Restrict CORS to approved domains if a separate mobile/web client consumes this API.
6. Never send database URLs or admin keys to browser code.
