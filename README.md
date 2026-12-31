# SpendWise — Expense Tracker App

A full-stack personal finance and expense tracking web application built with **React**, **Redux Toolkit**, **Express**, and **MongoDB**. Track daily expenses, manage monthly budgets, visualize spending trends, and export reports to CSV or PDF.

---

## Features

- **User Authentication (JWT):** Secure registration, login, and protected dashboard routes (`bcryptjs` password hashing + `jsonwebtoken`).
- **Expense Management (CRUD):** Add expenses with category-based description suggestions, edit description/category/date/amount inline, and delete expenses.
- **Monthly Budget Tracker:** Set and persist monthly budgets in MongoDB with live remaining balance, progress bar, and warning/overspend alerts.
- **Search, Filter & Sort:** Filter transactions by description, category, or date range, and sort by date or amount.
- **Analytics & Visuals:** Category breakdown bars, Recharts pie chart, and monthly spending bar chart.
- **Financial Insights:** Rule-based Financial Advisor showing highest/lowest spending categories, budget recommendations, saving tips, and a financial health score.
- **Export Reports:** Download filtered expenses as **CSV** or **PDF** (`jsPDF` + `jspdf-autotable`).
- **Light / Dark Theme:** Persistent theme toggle across auth pages and the dashboard.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, Redux Toolkit, React Router DOM, Recharts, jsPDF, CSS
- **Backend:** Node.js, Express 4, MongoDB, Mongoose 8, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`

---

## Project Structure

```text
Expense Tracker App/
├── backend/
│   ├── config/
│   │   ├── db.js                  # MongoDB connection
│   │   └── jwt.js                 # JWT secret loader with production guard
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile, budget update
│   │   └── expenseController.js   # Expense CRUD + validation
│   ├── middleware/
│   │   └── auth.js                # Bearer token verification
│   ├── models/
│   │   ├── Expense.js             # Expense schema
│   │   └── User.js                # User schema & password hashing
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── expenseRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/            # Charts, ExpenseForm, ExpenseList, BudgetManager, etc.
│   │   ├── constants/             # Expense categories
│   │   ├── pages/                 # Dashboard, Login, Register
│   │   ├── services/              # authService, expenseService
│   │   ├── store/                 # Redux slices (auth, expenses, theme)
│   │   └── utils/                 # Shared currency formatter
│   ├── .env.example
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js
├── Expense_Tracker_API.postman_collection.json
├── .gitignore
└── README.md
```

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd "Expense Tracker App"
```

### 2. Install Dependencies
```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configure Backend Environment Variables
Create `backend/.env` based on `backend/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
*(Frontend does not need a `.env` file locally; `frontend/vite.config.js` proxies `/api` requests to `http://localhost:5000`.)*

### 4. Run the Application
From `frontend/`, start both the backend and frontend together:
```bash
npm run dev
```
Or run them in separate terminals:
```bash
# Terminal 1 (Backend on http://localhost:5000)
cd backend
npm run dev

# Terminal 2 (Frontend on http://localhost:5173)
cd frontend
npm run client
```

---

## Scripts

### Backend (`backend/`)
- `npm start` — Start Express server (`node server.js`)
- `npm run dev` — Start Express server with `nodemon`

### Frontend (`frontend/`)
- `npm run dev` — Start both backend and frontend concurrently
- `npm run client` — Start Vite dev server
- `npm run server` — Start backend via `nodemon`
- `npm run build` — Build production bundle to `frontend/dist`
- `npm run lint` — Run ESLint

---

## API Endpoints

A Postman collection is included at `Expense_Tracker_API.postman_collection.json`.

### Health Check
- `GET /api/health` — Returns server status and timestamp

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new user (`username`, `email`, `password`)
- `POST /api/auth/login` — Authenticate user and receive JWT (`email`, `password`)
- `GET /api/auth/me` — Get current user profile *(Bearer token required)*
- `PUT /api/auth/budget` — Update monthly budget *(Bearer token required)*

### Expenses (`/api/expenses`, Bearer token required)
- `GET /api/expenses` — List logged-in user's expenses
- `POST /api/expenses` — Create an expense (`title`, `amount`, `category`, `date`)
- `PUT /api/expenses/:id` — Update an expense
- `DELETE /api/expenses/:id` — Delete an expense

---

## Deployment

### 1. Database (MongoDB Atlas)
Create a cluster, add a database user, allow network access (`0.0.0.0/0`), and copy your `MONGO_URI`.

### 2. Backend (Render / Railway)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI` = your MongoDB Atlas URI
  - `JWT_SECRET` = strong random secret (`node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`)
  - `NODE_ENV` = `production`
  - `CLIENT_URL` = your deployed frontend URL (e.g. `https://your-app.vercel.app`)

### 3. Frontend (Vercel / Netlify)
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_URL` = your deployed backend URL (e.g. `https://your-api.onrender.com`, no trailing slash)
- **SPA Routing:** Add a rewrite rule so routes like `/login` and `/register` resolve to `/index.html` (e.g. `frontend/vercel.json` with `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}` for Vercel, or `/* /index.html 200` in `frontend/public/_redirects` for Netlify).
