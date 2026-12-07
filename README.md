# Zerodha & Kite Clone (Full-Stack MERN)

A full-stack clone of **Zerodha** (`zerodha.com`) and the **Kite Trading Dashboard** (`kite.zerodha.com`) built with React, Bootstrap 5, Material UI, Chart.js, Node.js, Express 5, and MongoDB/Mongoose.

---

## Architecture

| App | Folder | Port | Description |
| :--- | :--- | :--- | :--- |
| **Marketing & Onboarding** | `frontend/` | `3000` | Home, About, Products, Pricing + Brokerage Calculator, Support Portal, and 3-step Signup/Login |
| **Kite Trading Dashboard** | `dashboard/` | `3002` | Protected trading terminal with live-ticking Watchlist, Market Depth, Intraday Charts, Buy/Sell Orders, Holdings, Positions, Funds, and Apps |
| **REST API & Portfolio Engine** | `backend/` | `3001` | JWT authentication, server-side OTP verification, per-user MongoDB holdings/positions/orders/funds/watchlist, and support tickets |

---

## Key Features

- **Authentication & Onboarding:**
  - 3-step Signup flow (10-digit mobile + server-issued 6-digit OTP verification + account creation with `bcrypt` hashing and JWT).
  - Cross-origin JWT session handoff between `frontend` (`:3000`) and `dashboard` (`:3002`), with route protection and `401` handling.
- **Dynamic Kite Trading Terminal:**
  - **Watchlist & Market Feed:** Live-ticking NSE stock quotes and `NIFTY 50` / `SENSEX` indices, watchlist filter tabs, NSE catalog search, add/remove instruments persisted in MongoDB, intraday `Chart.js` price modal, and Top-5 Bid/Ask Market Depth modal.
  - **Order Execution (`BUY` / `SELL`):** Supports `CNC` (Delivery) and `MIS` (Intraday), `MARKET` and `LIMIT`, available cash validation, weighted-average cost updates on Holdings/Positions, and instant UI refresh.
  - **Funds Management:** Initial `₹1,00,000` virtual balance per user with live Add Funds (UPI) and Withdraw endpoints.
- **Interactive Marketing Pages:**
  - **Brokerage Calculator:** Calculates Turnover, Brokerage, STT, Exchange Txn, GST, SEBI/Stamp Duty, Breakeven, and Net P&L across Equity Delivery, Intraday, Futures, and Options.
  - **Support Portal:** Live topic search, ticket creation modal, and MongoDB-persisted ticket tracker.

---

## Backend API Endpoints

- **Public:**
  - `GET /health` — Server health check
  - `GET /public/stats` — Live registered users, executed orders, and listed NSE instruments count
  - `GET /public/faqs` — Signup page FAQs from MongoDB
  - `POST /auth/send-otp` & `POST /auth/verify-otp` — Server-issued 6-digit OTP verification (persisted in MongoDB)
  - `POST /signup` & `POST /login` — Account creation & JWT login
  - `GET /support/categories` — Support portal categories & topics from MongoDB
  - `GET /support/tickets` & `POST /support/tickets` — Support ticket listing and creation
- **Protected (`Authorization: Bearer <token>`):**
  - `GET /me` — Current user profile
  - `GET /apps` — Ecosystem apps from MongoDB
  - `GET /market/indices`, `GET /market/stock/:symbol`, `GET /instruments?q=` — Live indices, stock chart/depth details, and NSE catalog search
  - `GET /watchlist`, `POST /watchlist`, `DELETE /watchlist/:symbol` — User watchlist CRUD
  - `GET /allHoldings`, `GET /allPositions` — User portfolio enriched with live quotes
  - `GET /allOrders`, `POST /newOrder` — Order history & execution
  - `GET /funds`, `POST /funds/add`, `POST /funds/withdraw` — User margin & cash management

### MongoDB Collections (MongoDB Compass)
`users`, `otps`, `instruments`, `market_indices`, `watchlists`, `holdings`, `positions`, `orders`, `funds`, `ecosystem_apps`, `faqs`, `support_categories`, `support_tickets` (reference collections auto-seed on first startup only if empty).

---

## Setup & Running Locally

### 1. Configure Environment
Copy `backend/.env.example` to `backend/.env` and set your values:
```env
PORT=3001
MONGO_URL=mongodb://127.0.0.1:27017/zerodha_clone
JWT_SECRET=your_strong_secret_key
```
`dashboard/.env` already configures `PORT=3002` so it runs cleanly alongside `frontend` on `3000`.

### 2. Install Dependencies (if not already installed)
```powershell
npm --prefix backend install
npm --prefix frontend install
npm --prefix dashboard install
```

### 3. Start All Services (in 3 terminals)
```powershell
npm run start:backend
npm run start:frontend
npm run start:dashboard
```

- Marketing Site: **http://localhost:3000**
- Kite Dashboard: **http://localhost:3002**
- Backend API: **http://localhost:3001**

---

## Running Tests & Production Builds
```powershell
npm run test:all
npm run build:all
```
