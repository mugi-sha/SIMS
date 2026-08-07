# SIMS — Stock Inventory Management System
SmartPark | National Practical Exam 2024-2025

## Tech
React + Vite + Tailwind (frontend) · Node.js + Express + MySQL (backend) · JWT auth · Axios · react-hot-toast · lucide-react · jsPDF.

## 1. Database setup (MySQL)
```bash
mysql -u root -p < backend-project/database/schema.sql
```
A default user is seeded: **admin / Admin@123**

## 2. Backend
```bash
cd backend-project
npm install
# Edit .env: set DB_PASSWORD and JWT_SECRET
npm run dev          # http://localhost:5000
```

## 3. Frontend
```bash
cd frontend-project
npm install
npm run dev          # http://localhost:5173
```

Login with `admin / Admin@123`, then use the sidebar:
- **Spare Parts** — add parts (Insert only)
- **Stock In** — record purchases (Insert only); auto-updates Spare Part quantity
- **Stock Out** — full CRUD; auto-decrements stock; blocks if not enough quantity
- **Reports** — Daily Stock Out + Daily Stock Status, exportable to PDF

## Notes
- Passwords are bcrypt-hashed; sessions use JWT (8h expiry).
- Password policy on `/auth/register`: 8+ chars, upper, lower, digit, special.
- ERD: `Spare_Part 1—N Stock_In` and `Spare_Part 1—N Stock_Out`.

## Folder structure
```
backend-project/
  server.js, package.json, .env
  config/db.js
  middleware/auth.js
  routes/{auth,spareParts,stockIn,stockOut,reports}.js
  database/schema.sql
frontend-project/
  package.json, index.html, vite.config.js, tailwind.config.js, postcss.config.js, .env
  src/
    main.jsx, App.jsx, index.css
    services/{api,reportService}.js
    context/AuthContext.jsx
    components/{PrivateRoute,Sidebar}.jsx
    pages/{Login,Dashboard,SpareParts,AddSparePart,StockIn,AddStockIn,StockOut,AddStockOut,Reports}.jsx
```
