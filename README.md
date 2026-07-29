# Car Dealership Inventory System

A full-stack RESTful Car Dealership Inventory Management application built with **Node.js, Express, TypeScript, Prisma, Supabase (hosted PostgreSQL), React, Vite, and Tailwind CSS**.

> **Note on Supabase & Authentication Architecture**:  
> Supabase is utilized **strictly as a hosted PostgreSQL database engine** accessed via Prisma ORM using standard PostgreSQL connection strings (`DATABASE_URL` transaction pooler & `DIRECT_URL` for migrations). This application does **NOT** use Supabase Auth or the Supabase Client SDK. All authentication, password hashing (bcrypt), JWT generation/validation, and role-based access control (Admin vs. User) are built directly within the Node.js/Express backend API.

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

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Environment Setup

In `backend/.env` (or copy from `backend/.env.example`):

```env
PORT=5000
JWT_SECRET=super_secret_car_dealership_jwt_key_2026

# Connect to Postgres via Supabase transaction pooler
DATABASE_URL="postgresql://postgres.qvtaehdnnnjookthveym:[YOUR-PASSWORD]@aws-1-ap-northeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Connect to Postgres via Supabase session pooler (for migrations)
DIRECT_URL="postgresql://postgres.qvtaehdnnnjookthveym:[YOUR-PASSWORD]@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres"
```

### Running Locally

1. **Install Dependencies**:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Database Migration & Seeding**:
   ```bash
   cd backend
   npx prisma db push
   npx ts-node prisma/seed.ts
   ```

3. **Start Servers**:
   - Backend API:
     ```bash
     cd backend && npm run dev
     # API running on http://localhost:5000
     ```
   - Frontend SPA:
     ```bash
     cd frontend && npm run dev
     # SPA running on http://localhost:3000
     ```

---

## Test Execution (TDD)

### Running Backend API Tests (Jest + Supertest)
```bash
cd backend
npm test
```

### Running Frontend Tests (Vitest + React Testing Library)
```bash
cd frontend
npm test
```
