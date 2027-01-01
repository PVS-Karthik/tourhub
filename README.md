# TourHub v2.1 — India Travel Discovery, Smart Trip Planner & Tourism Analytics Platform

[![TourHub CI](https://github.com/PVS-Karthik/tourhub/actions/workflows/ci.yml/badge.svg)](https://github.com/PVS-Karthik/tourhub/actions/workflows/ci.yml)
**Live Demos:** [Vercel (Full-Stack)](https://tourhub-eta.vercel.app) · [GitHub Pages (Frontend)](https://pvs-karthik.github.io/tourhub/)

> A production-style **full-stack travel & analytics platform** covering **all 28 Indian States and 8 Union Territories (36 regions, 53 geocoded destinations, 62 curated attractions)** — engineered with zero-setup built-in SQLite (`node:sqlite`), secure JWT/RBAC authentication, interactive India geo-map, 1-click Smart Trip Generator, shareable read-only itineraries, technical SEO, CSV/PDF exports, immutable audit logging, and an executive analytics & full-CRUD CMS console.

---

## Why TourHub Stands Out Across Domains

| Domain / Role | What TourHub Demonstrates |
|---|---|
| **Software Engineering / Full-Stack** | React 19 SPA with shareable slug routing (`/places/:slug`), Express REST API, flat JOIN queries (eliminated legacy N+1), pagination, server-side validation, multi-stage `Dockerfile`, GitHub Actions CI, automated backend & frontend tests. |
| **Security & Governance (Big 4 / FinTech / MNC)** | Per-user salted `scrypt` password hashing + `timingSafeEqual`, signed HS256 JWT auth, role-based access control (`traveler` vs `admin`), security headers, rate limiting, CSV formula-injection neutralization, immutable `audit_logs` table. |
| **Data & Business Analytics (Big 4 / Consulting)** | Normalized 9-table relational schema, SQL aggregations (`COUNT`, `AVG`, `GROUP BY`), KPI dashboard (views, searches, zero-result rate, funnel metrics), category & zone performance, one-click **CSV export** for Excel / Power BI. |
| **Product Management & UX** | Public discovery home (no login wall), **Interactive India Map** (`53/53` geocoded pins), **1-Click Smart Trip Generator**, **Shareable read-only trip links** (`/trips/shared/:token`), multi-day Trip Planner with inline stop notes/day editing & **server-computed INR budget breakdowns**, wishlist comparison matrix, printable/PDF view. |
| **Digital Marketing & Technical SEO** | Dynamic `<title>` & meta description per destination, Open Graph / Twitter Cards, JSON-LD `WebSite` schema, live database-driven **`/sitemap.xml`** & **`/robots.txt`**, **UTM campaign attribution** (`utm_source` / `utm_medium` / `utm_campaign`), and **zero-result search content-gap reports**. |

---

## System Architecture

```mermaid
flowchart LR
  User["Browser (Traveler / Admin / Crawler)"] --> React["React 19 SPA<br/>Explore · Detail · Planner · Saved · Admin"]
  React -->|"REST + Bearer JWT + UTM params"| Express["Express API v2.0<br/>Security Headers · Rate Limiter · Validation"]
  Express --> Auth["scrypt + HS256 JWT<br/>RBAC Middleware"]
  Express --> DB[("Built-in SQLite (WAL)<br/>9 Normalized Tables")]
  Express --> SEO["Dynamic /sitemap.xml<br/>& /robots.txt"]
  Express --> CSV["Sanitized CSV Exports<br/>(Trips & Analytics)"]
```

## Entity-Relationship Overview

```mermaid
erDiagram
  REGIONS ||--o{ PLACES : contains
  PLACES ||--o{ SPOTS : includes
  PLACES ||--o{ REVIEWS : receives
  USERS ||--o{ REVIEWS : writes
  USERS ||--o{ BOOKMARKS : saves
  PLACES ||--o{ BOOKMARKS : saved_in
  USERS ||--o{ ITINERARIES : owns
  ITINERARIES ||--o{ ITINERARY_ITEMS : schedules
  PLACES ||--o{ ITINERARY_ITEMS : stop
  USERS ||--o{ AUDIT_LOGS : triggers
  PLACES ||--o{ ANALYTICS_EVENTS : tracks
```

---

## Zero-Friction Demo Accounts

Both accounts are auto-seeded on first start (with one-click fill buttons on `/login`):

| Role | Email | Password | Access |
|---|---|---|---|
| **Traveler** | `demo@tourhub.in` | `Travel@2027` | Wishlist, Trip Planner, Budget Estimator, Reviews, CSV Export |
| **Admin** | `admin@tourhub.in` | `Admin@2027` | Everything above + Executive Analytics, UTM Attribution, Content Gaps, Destination CMS, Audit Logs |

---

## Quickstart (Zero External DB Setup)

Requires **Node.js `>= 22.5`** (uses built-in `node:sqlite`).

### 1. Start the Backend API (port `5000`)
```bash
cd backend
npm install
npm start
```
On first boot, TourHub automatically creates `backend/data/tourhub.sqlite`, seeds all **28 States + 8 Union Territories**, **50+ destinations**, demo accounts, sample reviews, a sample Rajasthan itinerary, and 30-day synthetic analytics/UTM telemetry.

### 2. Start the React Frontend (port `3000`)
```bash
# In a second terminal at repo root
npm install --legacy-peer-deps
npm start
```

### Or Run as a Single Production Build
```bash
npm run build
cd backend && npm start
# Opens full app + API + sitemap.xml on http://localhost:5000
```

### Or Run with Docker
```bash
docker compose up --build
```

---

## Testing & Verification

```bash
# Backend integration tests (auth, RBAC, filters, budgets, reviews, CMS, audit logs, SEO)
cd backend && npm test

# Frontend component test
CI=true npm test -- --watchAll=false
```

---

## Key API Endpoints

| Method & Path | Auth | Purpose |
|---|---|---|
| `GET /api/health` | Public | Service health & live DB counts |
| `GET /api/facets` | Public | Totals, category & zone facet counts |
| `GET /api/regions` | Public | All 36 States & Union Territories with counts |
| `GET /api/places` | Public | Search, filter (`category`, `zone`, `region`, `maxBudget`, `sort`), paginate + zero-result search logging |
| `GET /api/places/:slug` | Public | Shareable SEO detail page, spots, reviews, related destinations |
| `POST /api/auth/register` / `login` | Public | Salted `scrypt` + HS256 JWT issuance |
| `GET /api/bookmarks` / `POST /api/bookmarks/toggle` | Traveler | Wishlist management |
| `GET/POST/PATCH/DELETE /api/itineraries` | Traveler | Multi-day Trip Planner CRUD + server-side INR budget calculator |
| `GET /api/itineraries/:id/export.csv` | Traveler | Sanitized CSV itinerary export |
| `POST /api/places/:id/reviews` / `DELETE /api/reviews/:id` | Traveler/Admin | Reviews with automatic rating recalculation |
| `GET /api/admin/analytics` | **Admin** | KPIs, funnel, category/zone charts, UTM attribution, content gaps |
| `GET /api/admin/analytics/export.csv` | **Admin** | Downloadable CSV report for Excel / Power BI |
| `GET /api/map/places` | Public | All 53 geocoded destinations (`lat`/`lng`) for interactive India map |
| `POST /api/itineraries/generate` | Traveler | Smart 1-click multi-day itinerary generator by zone/vibe/days/budget |
| `POST /api/itineraries/:id/share` | Traveler | Generates public read-only share token |
| `GET /api/trips/shared/:token` | Public | Read-only shared itinerary view (zero login required) |
| `POST/PUT/DELETE /api/admin/places` | **Admin** | Destination CMS full CRUD (Create, Edit, Delete; auto-updates `/sitemap.xml`) |
| `GET /api/admin/audit-logs` | **Admin** | Immutable security & governance log |
| `GET /sitemap.xml` / `/robots.txt` | Public | Dynamic database-driven SEO files |

---

## Project Structure

```text
tourhub/
├── .github/workflows/ci.yml      # GitHub Actions CI (backend + frontend tests + build)
├── Dockerfile                    # Multi-stage production build
├── docker-compose.yml            # One-command container setup
├── render.yaml                   # One-click cloud deployment blueprint
├── public/                       # SEO metadata, Open Graph, JSON-LD
├── src/
│   ├── components/               # Navbar, DestinationCard
│   ├── context/AuthContext.js    # JWT session state
│   ├── lib/api.js                # API client, UTM capture, INR formatting, CSV download
│   ├── pages/                    # Explore, PlaceDetail, Planner, Saved, Admin, Auth
│   └── styles/app.css            # Responsive design system + print stylesheet
└── backend/
    ├── db/database.js            # Built-in node:sqlite schema, auto-seeding & budget engine
    ├── db/seedMetadata.js        # 36 regions metadata & destination enrichment
    ├── middleware/auth.js        # scrypt hashing, HS256 JWT, RBAC guards
    ├── middleware/security.js    # Security headers, rate limiter, CSV sanitizer, logger
    ├── routes/                   # auth, catalog, planner, admin
    ├── tests/api.test.js         # 11 integration tests (node:test)
    └── server.js                 # Express app factory + SEO + static SPA serving
```

---

## Optional MySQL Migration
Legacy MySQL scripts (`db.js`, `init-db.js`, `seed.js`, `schema.sql`, `states.js`) are archived cleanly under `backend/legacy-mysql/`. See [MYSQL_SETUP.md](MYSQL_SETUP.md) for migration instructions.
