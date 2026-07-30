# Car Dealership Inventory System

A full-stack RESTful Car Dealership Inventory Management application built with **Node.js, Express, TypeScript, Prisma, Supabase (hosted PostgreSQL), React, Vite, and Tailwind CSS**.

🚀 **Live Vercel Deployment**: [https://car-dealership-inventory-system-opal.vercel.app/](https://car-dealership-inventory-system-opal.vercel.app/)

> **Note on Supabase & Authentication Architecture**:  
> Supabase is utilized **strictly as a hosted PostgreSQL database engine** accessed via Prisma ORM using standard PostgreSQL connection strings (`DATABASE_URL` transaction pooler & `DIRECT_URL` for migrations). This application does **NOT** use Supabase Auth or the Supabase Client SDK. All authentication, password hashing (bcrypt), JWT generation/validation, and role-based access control (Admin vs. User) are built directly within the Node.js/Express backend API.

---

## Screenshots

### 👤 Buyer Experience

| Screen | Description |
|:---|:---|
| ![Login](docs/screenshots/buyer_login.png) | Login / Register modal with form validation |
| ![Showroom](docs/screenshots/buyer_showroom.png) | Live showroom catalog — stock badges, search & filters |
| ![Purchase](docs/screenshots/buyer_purchase.png) | Purchase confirmation with stock decrement in real time |
| ![My Garage](docs/screenshots/buyer_garage.png) | My Garage — purchased car specs & RTO verified legal documents |

---

### 🔐 Admin Experience

| Screen | Description |
|:---|:---|
| ![Dashboard](docs/screenshots/admin_dashboard.png) | Admin showroom dashboard with Add / Edit / Delete / Restock controls |
| ![Add Vehicle](docs/screenshots/admin_add_vehicle.png) | Add new vehicle form (Admin only) |
| ![Garage Sales](docs/screenshots/admin_garage_sales.png) | Garage Sales — revenue metrics, monthly breakdown & buyer ledger |

---

## Features

### 1. Backend RESTful API
- **User Authentication**: Token-based JWT authentication (`/api/auth/register`, `/api/auth/login`).
- **Vehicle Catalog (Protected)**:
  - `GET /api/vehicles` — View all available vehicles.
  - `GET /api/vehicles/search` — Search/filter by make, model, category, or price range.
  - `POST /api/vehicles` — Add a new vehicle (*Admin only*).
  - `PUT /api/vehicles/:id` — Update vehicle details (*Admin only*).
  - `DELETE /api/vehicles/:id` — Delete a vehicle (*Admin only*).
- **Inventory Control (Protected)**:
  - `POST /api/vehicles/:id/purchase` — Purchase vehicle unit (decrements stock, prevents purchase if stock is 0).
  - `POST /api/vehicles/:id/restock` — Restock inventory quantity (*Admin only*).

### 2. Modern React SPA Frontend
- **Design System**: Built with HTML5, CSS3, Tailwind CSS, Lucide icons, glassmorphism UI, glowing accents, and micro-animations.
- **Role-Based Views**:
  - **Standard User**: Live vehicle catalog, search/filters, purchase button (dynamically disabled when quantity is 0).
  - **Admin User**: Dedicated portal controls for adding, editing, deleting, and restocking vehicle stock.
- **Preset Quick Accounts**: Instant one-click demo login for Executive Admin and Customer roles.

---

## Tech Stack & Architecture

| Layer | Technology |
| :--- | :--- |
| **Backend API** | Node.js, Express, TypeScript, JWT, bcryptjs |
| **Database** | Prisma ORM, PostgreSQL (Hosted on Supabase) |
| **Frontend SPA** | React 18, Vite, TypeScript, Tailwind CSS |
| **Backend Tests** | Jest, Supertest (TDD Pattern) |
| **Frontend Tests** | Vitest, React Testing Library (RTL) |

---

## Test Coverage & Quality Report

### Jest Test Suite Coverage Summary (`npm test -- --coverage`)

```text
-----------------------|---------|----------|---------|---------|---------------------------------------------
File                   | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s                           
-----------------------|---------|----------|---------|---------|---------------------------------------------
All files              |   84.40 |    71.96 |   85.45 |   83.92 |                                             
 src                   |   77.27 |    56.52 |   70.83 |   78.48 |                                             
  app.ts               |   87.50 |   100.00 |    0.00 |   87.50 | 17,26                                       
  prisma.ts            |   75.00 |    56.52 |   77.27 |   76.19 | 43-46,59-60,91-99,148                       
 src/controllers       |   77.01 |    75.00 |  100.00 |   74.35 |                                             
  authController.ts    |   68.42 |    50.00 |  100.00 |   64.70 | 13-17,33-34                                 
  vehicleController.ts |   79.41 |    80.00 |  100.00 |   77.04 | 21-22,31-32,41-42,55-56,69-70,91-92,113-114 
 src/middleware        |   96.55 |    84.61 |  100.00 |  100.00 |                                             
  auth.ts              |   96.55 |    84.61 |  100.00 |  100.00 | 23-27                                       
 src/routes            |  100.00 |   100.00 |  100.00 |  100.00 |                                             
  authRoutes.ts        |  100.00 |   100.00 |  100.00 |  100.00 |                                             
  vehicleRoutes.ts     |  100.00 |   100.00 |  100.00 |  100.00 |                                             
 src/services          |   94.84 |    75.86 |   92.85 |   94.18 |                                             
  authService.ts       |   90.62 |    66.66 |   75.00 |   90.00 | 21-22,41                                    
  vehicleService.ts    |   96.92 |    77.55 |  100.00 |   96.42 | 90-91                                       
 src/validators        |   76.47 |    69.23 |  100.00 |   74.46 |                                             
  authValidator.ts     |   78.26 |    66.66 |  100.00 |   76.19 | 18,23-24,38-39                              
  vehicleValidator.ts  |   75.00 |    70.58 |  100.00 |   73.07 | 34,40,45-46,65,70-71                        
-----------------------|---------|----------|---------|---------|---------------------------------------------
Test Suites: 9 passed, 9 total
Tests:       37 passed, 37 total
Snapshots:   0 total
Time:        16.61 s
```

---

## Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher
- Git

> **No database required to run locally.** If `DATABASE_URL` is not configured or Supabase is unreachable, the backend automatically falls back to a fully seeded **in-memory database** with demo Indian vehicles and two preset accounts. All features (purchase, restock, search, admin) work in fallback mode.

---

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/carDealershipInventorySystem.git
cd carDealershipInventorySystem
```

---

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### 3. Configure Environment Variables

```bash
# Copy the example env file
cp backend/.env.example backend/.env
```

Then open `backend/.env` and fill in your values:

```env
PORT=5000
JWT_SECRET=super_secret_car_dealership_jwt_key_2026

# Optional — leave blank to use in-memory database fallback
DATABASE_URL="postgresql://postgres.<PROJECT-REF>:<PASSWORD>@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.<PROJECT-REF>:<PASSWORD>@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres"
```

> If you skip the Supabase credentials, the app runs fully offline via the built-in in-memory fallback — no setup required.

---

### 4. (Optional) Database Migration & Seeding

Only needed if you have a real Supabase PostgreSQL instance configured:

```bash
cd backend
npx prisma db push          # Sync schema to Supabase
npx ts-node prisma/seed.ts  # Seed Indian vehicle data and demo users
```

---

### 5. Start the Servers

**Terminal 1 — Backend API (port 5000):**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend SPA (port 3000):**
```bash
cd frontend
npm run dev
```

Then open **http://localhost:3000** in your browser.

---

### 6. Demo Accounts (Preset)

| Role | Email | Password |
|:---|:---|:---|
| **Admin** | `admin@dealership.com` | `AdminSecret123!` |
| **Buyer** | `buyer@dealership.com` | `UserSecret123!` |

---

### 7. Verify Setup — Run All Tests

```bash
# From the project root — runs backend (Jest) + frontend (Vitest) together
npm test
```

Expected output:
```
Test Suites: 9 passed, 9 total   ← Backend
Tests:       37 passed, 37 total
Test Files:  4 passed (4)        ← Frontend
Tests:       13 passed (13)
```

---

## Test Execution (TDD)

### Backend API Tests (Jest + Supertest)
```bash
cd backend
npm test

# With coverage report
npm test -- --coverage
```

### Frontend Tests (Vitest + React Testing Library)
```bash
cd frontend
npm test
```

### Run Both (from root)
```bash
npm test
```
