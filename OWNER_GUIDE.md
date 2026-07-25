# GASLY — Owner Walkthrough

Complete guide to running, operating, and deploying your GASLY LPG delivery platform.

---

## 1. What you own

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS 4 |
| Backend | Next.js Route Handlers (REST API under `/api/v1`) |
| Database | PostgreSQL via Drizzle ORM |
| Icons / Fonts | lucide-react, Sora + Manrope |

Brand: **GASLY green `#00843D`**, **flame yellow `#FDB913`**, tagline *"Gas. Delivered."*

---

## 2. Page map

| URL | Purpose |
|---|---|
| `/` | Public marketing landing page |
| `/app` | The live product — all 4 role workspaces |
| `/backend` | Backend console: DB status, API docs, copyable setup commands |
| `/api/v1/docs` | Machine-readable API reference (JSON) |

---

## 3. The frontend (`/app`)

`/app` contains **four workspaces**, switched from the left sidebar (or the top pill bar on mobile).

### Customer workspace
Opens on the official customer UI screenshot, then **"Use Customer App"** launches the working flow:

1. **Home** — address bar, wallet balance, nearby stations with live ₦/kg pricing
2. **Order Refill** — a 3-step flow:
   - Step 1: choose gas station
   - Step 2: choose cylinder size (6 / 10 / 12.5 / 25 / 50 kg) → then **choose number of cylinders (1–10)** → delivery timing
   - Step 3: checkout with itemized gas + delivery + service fee, and payment method (Wallet / Card / Transfer / USSD / Pay on Delivery)
3. **Live Tracking** — animated route map, moving rider marker, 9-stage progress pipeline, rider card with delivery OTP
4. **Orders / Wallet / Profile** — history with receipts, wallet top-up & withdraw, saved addresses & cylinders

Wallet balance genuinely deducts on payment, and insufficient funds are blocked.

### Rider workspace
Opens on the official rider UI screenshot, then **"Use Rider Dashboard"** launches the working flow:

- Online / Offline toggle (controls whether jobs appear)
- Job feed with pickup, drop-off, distance and payout — **Accept** or **Decline**
- Delivery pipeline: Navigate → Cylinder Picked Up → Upload Photo Proof → Verify OTP → Collect payout
- Earnings, completed jobs, rating and acceptance-rate stats update live

### Gas Station workspace
- Subscription banner (Premium plan status)
- KPIs: today's orders, kg sold, revenue, low-stock alerts
- **Order queue**: Accept → Prepare → Ready for Pickup → Complete (completing credits revenue, increments kg sold, decrements inventory)
- Inventory bars per cylinder size with one-click restock
- Price editor showing your ₦/kg, the ₦100 platform fee, and your net earning
- Weekly sales chart

### Super Admin workspace
Two tabs:

**Overview** — animated KPIs, revenue mix bars, fraud monitor, rider & station approval queues, and the **Commission Cockpit** (rider % slider, ₦/kg markup, service fee).

**User Monitoring** — your end-user oversight centre:
- Every customer, rider and station in one table
- Search by name, ID, email, phone or city
- Filter by role and by status (active / pending / suspended)
- Shows online presence, last seen, device, current activity, lifetime value, risk level
- Click any user for a detail panel with **Suspend** / **Reactivate** actions
- Every action is written to the `activity_logs` audit table

---

## 4. Login credentials

**There is currently no login system.** This is important to know:

- `/app` is **open** — the role switcher is a workspace selector, not authentication
- There are **no user passwords** in the database
- The **only credential in the system** is `GASLY_ADMIN_API_KEY`, which protects the backend API routes

The seeded accounts below are **data records for monitoring**, not sign-in accounts:

| Public ID | Role | Name |
|---|---|---|
| `ADM-0001` | super_admin | Gasly Super Admin |
| `STA-0001` | station_admin | Greenfield Gas Manager |
| `RID-2341` | rider | Musa Adamu |
| `RID-2345` | rider | Mary James |
| `CUS-10428` | customer | Adeola Bello |
| `CUS-10791` | customer | Chikezie Okafor |

> **Before launch you must add real authentication** (see §9).

---

## 5. Environment variables

Only two are required. Both are **server-side only** — never prefix them with `NEXT_PUBLIC_`.

```env
# PostgreSQL connection string
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE

# Protects all admin API routes. Use a long random value.
GASLY_ADMIN_API_KEY=your-long-random-secret
```

Generate a strong key:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Behaviour of the key:**
- If **not set** in development → protected routes stay open (convenient local testing)
- If **not set** in production → protected routes return `503` (fails safe)
- If **set** → every protected route requires it, wrong keys get `401`

---

## 6. Run it locally

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env
#    then edit .env with your DATABASE_URL and GASLY_ADMIN_API_KEY

# 3. Create the database tables
npx drizzle-kit push

# 4. Start
npm run dev
```

Open <http://localhost:3000>

**Seed starter data** (6 users, 3 stations, 2 riders, 2 orders, settings, audit logs):

```bash
curl -X POST http://localhost:3000/api/v1/setup \
  -H "x-gasly-admin-key: $GASLY_ADMIN_API_KEY"
```

This is **idempotent** — if data already exists it makes no changes.

### Useful commands

```bash
npm run dev        # dev server
npm run build      # production build
npm start          # run production build
npm run lint       # eslint
npm run typecheck  # typescript
npx drizzle-kit push  # apply schema changes to the DB
```

---

## 7. Database

Six tables, defined in `src/db/schema.ts`:

| Table | Holds |
|---|---|
| `users` | All accounts — customers, riders, station admins, super admins. Includes role, status, verified, city, device, last_seen_at |
| `gas_stations` | Station name, address, base price/kg, inventory kg, subscription status, license verified |
| `rider_profiles` | Vehicle type, plate, rating, acceptance rate, earnings, completed jobs |
| `orders` | Order public ID, customer/rider/station links, cylinder kg, **cylinder_quantity**, total ₦, payment method & status, delivery status, proof of delivery |
| `activity_logs` | Audit trail — who did what, to which record, with metadata |
| `platform_settings` | Rider commission %, Gasly markup per kg, platform service fee |

Inspect it directly:

```bash
psql $DATABASE_URL -c "\dt"
psql $DATABASE_URL -c "SELECT public_id, role, name, status FROM users;"
psql $DATABASE_URL -c "SELECT public_id, cylinder_quantity, cylinder_kg, total_ngn, delivery_status FROM orders;"
```

To change the schema: edit `src/db/schema.ts`, then run `npx drizzle-kit push`.

---

## 8. API routes

Base URL: `/api/v1`

### Public

| Method | Route | Returns |
|---|---|---|
| `GET` | `/api/v1/health` | Database connectivity + timestamp |
| `GET` | `/api/v1/docs` | Full machine-readable API reference |
| `GET` | `/api/health` | Legacy simple health check |

### Protected — require the admin key

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/v1/setup` | Seed starter data (idempotent) |
| `GET` | `/api/v1/overview` | Platform totals: users, orders, revenue |
| `GET` | `/api/v1/users` | List / search / filter all end users |
| `PATCH` | `/api/v1/users/:publicId` | Suspend, reactivate, or set verification |
| `GET` | `/api/v1/orders` | Orders joined with customer, rider, station |

Pass the key either way:

```bash
-H "x-gasly-admin-key: YOUR_KEY"
-H "Authorization: Bearer YOUR_KEY"
```

### Worked examples

```bash
KEY=your-admin-key

# Platform snapshot
curl http://localhost:3000/api/v1/overview -H "x-gasly-admin-key: $KEY"
# {"users":{"customers":2,"riders":2,"stationAdmins":3,"active":6,"pending":0},
#  "orders":{"total":2},"revenue":{"totalNgn":49690}}

# All active riders
curl "http://localhost:3000/api/v1/users?role=rider&status=active" \
  -H "x-gasly-admin-key: $KEY"

# Search any end user
curl "http://localhost:3000/api/v1/users?q=adeola" -H "x-gasly-admin-key: $KEY"

# Suspend an account (writes an audit log row)
curl -X PATCH http://localhost:3000/api/v1/users/RID-2345 \
  -H "Content-Type: application/json" -H "x-gasly-admin-key: $KEY" \
  -d '{"status":"suspended"}'

# Reactivate
curl -X PATCH http://localhost:3000/api/v1/users/RID-2345 \
  -H "Content-Type: application/json" -H "x-gasly-admin-key: $KEY" \
  -d '{"status":"active"}'

# Orders in a given stage
curl "http://localhost:3000/api/v1/orders?status=refilling" \
  -H "x-gasly-admin-key: $KEY"
```

Query parameters for `/api/v1/users`: `role`, `status`, `q`, `limit` (max 100).
Query parameters for `/api/v1/orders`: `status`, `limit` (max 100).

---

## 9. Before you go live

The build is production-ready as a system, but these are **required** before real customers use it:

1. **Add real authentication.** Replace the open role switcher with proper sign-in (NextAuth / Clerk / Supabase Auth) and enforce role-based access so a customer can never open the admin workspace.
2. **Protect `/app` and `/backend`** behind that auth layer.
3. **Replace the API key** with authenticated sessions for staff, keeping the key only for machine-to-machine use.
4. **Wire the UI to the API.** The four workspaces currently run on in-memory demo state so you can click through the full journey. Point them at `/api/v1/*` to persist real orders.
5. **Integrate real services** — Paystack/Flutterwave for payments, Google Maps for live tracking, Twilio/Termii for OTP SMS.
6. **Rotate `GASLY_ADMIN_API_KEY`** and never commit `.env`.

---

## 10. Deploy

### Vercel (recommended)

1. Push the repo to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. Add environment variables under **Settings → Environment Variables**:
   - `DATABASE_URL`
   - `GASLY_ADMIN_API_KEY`
4. Deploy

Managed Postgres options: **Neon**, **Supabase**, **Railway**, or **Vercel Postgres**.

After the first deploy, apply the schema and seed:

```bash
DATABASE_URL="your-production-url" npx drizzle-kit push

curl -X POST https://your-domain.com/api/v1/setup \
  -H "x-gasly-admin-key: YOUR_PRODUCTION_KEY"
```

### Any Node host (Railway / Render / Fly / VPS)

```bash
npm install
npm run build
npm start          # serves on port 3000
```

Set both environment variables in the host's dashboard, and run `npx drizzle-kit push` once against the production database.

### Post-deploy check

```bash
curl https://your-domain.com/api/v1/health
# {"ok":true,"service":"gasly-backend","database":"connected", ...}
```

---

## 11. Project structure

```
src/
├─ app/
│  ├─ page.tsx                    # landing page
│  ├─ app/page.tsx                # the product (4 workspaces)
│  ├─ backend/page.tsx            # backend console
│  ├─ layout.tsx                  # fonts + metadata
│  ├─ globals.css                 # theme + animations
│  └─ api/
│     ├─ health/route.ts
│     └─ v1/
│        ├─ docs/route.ts
│        ├─ health/route.ts
│        ├─ overview/route.ts
│        ├─ setup/route.ts
│        ├─ orders/route.ts
│        └─ users/
│           ├─ route.ts
│           └─ [id]/route.ts
├─ components/app/
│  ├─ AppShell.tsx                # sidebar + role switching
│  ├─ CustomerView.tsx
│  ├─ RiderView.tsx
│  ├─ StationView.tsx
│  ├─ AdminView.tsx               # incl. User Monitoring
│  ├─ BackendAccessPanel.tsx
│  ├─ ReferenceInterface.tsx
│  └─ toast.tsx                   # notifications + ₦ formatter
├─ db/
│  ├─ index.ts                    # Drizzle client
│  └─ schema.ts                   # 6 tables
└─ lib/
   └─ admin-api.ts                # API key guard

public/
├─ gasly-official-logo.svg        # official green + yellow logo
├─ ui-customer.png                # official customer UI
├─ ui-rider.png                   # official rider UI
├─ ui-admin.png
└─ ui-station.png
```
