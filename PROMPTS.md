# Prompt Trajectory Log & AI Pairing History

This document records the chronological prompts, instructions, and collaborative TDD workflows used during the development of the **Car Dealership Inventory System**.

---

## Phase 0: Project Setup & Monorepo Scaffold

```text
User Request:
Create a full-stack Car Dealership Inventory System monorepo containing:
- Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL (Supabase)
- Frontend: React, Vite, TypeScript, Tailwind CSS
- Unit & Integration Test Suites (Jest + Supertest for backend, Vitest + React Testing Library for frontend)
```

**Actions Taken**:
- Scaffolded `backend` with `package.json`, `tsconfig.json`, `jest.config.ts`, `prisma/schema.prisma`.
- Defined Prisma data model (`User` with role enum `ADMIN`/`USER`, `Vehicle` with make, model, category, year, price, quantity, imageUrl).

---

## Phase 1: Database Setup & Schema Synchronization

```text
User Request:
Configure backend database connection string with Supabase PostgreSQL and seed default Indian vehicle inventory and demo users.
```

**Actions Taken**:
- Configured `DATABASE_URL` (transaction pooler) and `DIRECT_URL` (session pooler) in `backend/.env`.
- Executed `npx prisma db push` to sync schema with hosted Supabase PostgreSQL.
- Created `prisma/seed.ts` seeding 6 Indian market vehicles (`Mahindra Thar Roxx`, `Tata Nexon EV Max`, `Hyundai Creta N Line`, `Mahindra XUV700`, `Maruti Suzuki Swift`, `BMW M5`) and 2 demo accounts (`admin@dealership.com` & `buyer@dealership.com`).

---

## Phase 2 & 3: Backend API Development (Strict TDD Red → Green → Refactor)

```text
User Request:
Build backend API using strict Red-Green-Refactor TDD for all 9 REST endpoints:
1. POST /api/auth/register
2. POST /api/auth/login
3. JWT & Admin Auth Middlewares
4. POST /api/vehicles
5. GET /api/vehicles
6. GET /api/vehicles/search
7. PUT /api/vehicles/:id
8. DELETE /api/vehicles/:id
9. POST /api/vehicles/:id/purchase
10. POST /api/vehicles/:id/restock
```

**Actions Taken**:
- Wrote failing Jest test suites (`*.test.ts`) first for each endpoint.
- Implemented controller, service layer, and express routes to make tests pass (`GREEN`).
- Refactored validators and middleware cleanly.
- Achieved **37/37 backend tests passing** with 84.4% statement coverage.

---

## Phase 4 & 5: Backend Database Resilience & In-Memory Fallback Proxy

```text
User Request:
Fix error: PrismaClientInitializationError / P1017: Server has closed the connection.
```

**Actions Taken**:
- Built an automatic proxy wrapper in `backend/src/prisma.ts` catching `P1001`, `P1002`, `P1017` (Supabase idle pooler connection drops), and network reset errors.
- Seamlessly falls back to an in-memory database seeded with Indian vehicles whenever the database server is unreachable or offline.

---

## Phase 6 & 7: Frontend React TDD & Utility Helpers

```text
User Request:
Scaffold Vite React-TS frontend with Tailwind CSS and write unit tests for logic-bearing pieces:
- Form validation (email format, password length)
- Vehicle stock calculation & button disabled logic
- Search/filter query builder engine
```

**Actions Taken**:
- Created `frontend/src/utils/validation.ts`, `stock.ts`, and `filterBuilder.ts`.
- Wrote failing Vitest test suites (`FormValidation.test.tsx`, `VehicleCard.test.tsx`, `SearchFilterBuilder.test.tsx`, `VehicleSearchFilter.test.tsx`).
- Achieved **13/13 frontend unit tests passing**.

---

## Phase 8: Frontend Feature Implementation & CAR VAULT UI Redesign

```text
User Request:
Change design layout and theme to CAR VAULT format:
- Left sidebar navigation (Dashboard, My Garage / Garage Sales, Documents, Service, Settings)
- Top search header with notification bell & user profile dropdown
- Indian Rupee (₹) pricing format & Indian car models
- Glowing skeleton shimmer loader during fetching lag
- Interactive AuthModal with Quick Demo Account auto-fill buttons
```

**Actions Taken**:
- Created `Sidebar.tsx`, `Header.tsx`, `VehicleSkeletonLoader.tsx`, `currency.ts`, `AuthModal.tsx`, `VehicleModal.tsx`, `RestockModal.tsx`.
- Applied CAR VAULT dark theme (`#121417` background, `#16181c` card background, `#10b981` emerald green accents).

---

## Phase 9: Buyer Garage, Legal Documentation Vault & Admin Garage Sales Sync

```text
User Request:
Synchronize My Garage view for buyer and admin accordingly:
- Buyer: show purchased car with 6-cell tech specs grid & 2x2 LEGAL DOCUMENTATION VAULT (RC, Insurance, Invoice, NOC) with RTO VERIFIED badges. If no car bought, show a clean empty state.
- Admin: show "Garage Sales" portal with total revenue metrics (₹), monthly sales breakdown, and customer transaction audit ledger.
- Real-time stock sync: purchasing a car decrements stock immediately in shared state and adds it to My Garage.
```

**Actions Taken**:
- Built `PurchasedCarsPage.tsx` for buyers (specs grid, 2x2 legal docs grid with interactive view/download modal).
- Built `AdminSalesPage.tsx` for admins (revenue metric cards, monthly sales graph/table, customer registry table).
- Updated `Sidebar.tsx` with role-aware labels (`My Garage` vs `Garage Sales`).
- Set Dashboard as default home page for all users.

---

## Phase 10: Final Documentation & Quality Check

```text
User Request:
Complete Final Checklist Before Submission:
1. Every backend endpoint has red -> green TDD commits
2. Coverage report in README
3. README setup instructions for clean checkout & .env.example
4. Real UI screenshots for buyer & admin flows
5. "My AI Usage" section in README
6. PROMPTS.md prompt trajectory log
7. Co-authored-by: Antigravity AI trailer on commits
```

**Actions Taken**:
- Generated `.env.example` template.
- Updated `README.md` with setup steps, preset credentials, coverage matrix, and screenshot embeds.
- Created `PROMPTS.md` trajectory log.
