# 🚀 QUICK START - Get Running in 10 Minutes!

## ⚡ Super Fast Setup

### 1. Install PostgreSQL (if not installed)
- Download: https://www.postgresql.org/download/windows/
- Install with password: `postgres123`
- Keep default port: `5432`

### 2. Create Database
Open Command Prompt:
```bash
psql -U postgres
# Enter password: postgres123
CREATE DATABASE scamguard;
\q
```

### 3. Configure Backend
Copy this EXACT content to your `.env` file:

**File: apps/api/.env**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres123
DB_NAME=scamguard
JWT_SECRET=scamguard-super-secret-key-2024-change-in-production-abc123xyz789
JWT_EXPIRATION=7d
PORT=3001
NODE_ENV=development
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

### 4. Configure Frontend
**File: apps/web/.env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=ScamGuard
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Start Backend (Terminal 1)
```bash
cd apps/api
npm install
npm run start:dev
```
Wait for: "🚀 Application is running on: http://localhost:3001/api"

### 6. Start Frontend (Terminal 2 - NEW window)
```bash
cd apps/web
npm install
npm run dev
```
Wait for: "ready started server on 0.0.0.0:3000"

### 7. Open Browser
Go to: http://localhost:3000

---

## 🎯 What You Need to Change

### In apps/api/.env:
**ONLY change this line if your PostgreSQL password is different:**
```env
DB_PASSWORD=your_actual_postgres_password
```

### Everything else is already configured correctly!

---

## ✅ Checklist

- [ ] PostgreSQL installed
- [ ] Database "scamguard" created
- [ ] apps/api/.env file configured
- [ ] apps/web/.env.local file configured
- [ ] Backend running on port 3001
- [ ] Frontend running on port 3000
- [ ] Browser open at http://localhost:3000

---

## 🎉 You're Done!

No API keys needed! The app is fully functional with:
- ✅ User registration
- ✅ Login/Logout
- ✅ Create reports
- ✅ Search scams
- ✅ Vote on reports
- ✅ Dashboard with stats

---

## 🆘 Common Issues

### "Cannot connect to database"
→ Check PostgreSQL is running: `services.msc` (Windows)
→ Verify password in .env matches your PostgreSQL password

### "Port already in use"
→ Kill the process:
```bash
netstat -ano | findstr :3001
taskkill /PID <number> /F
```

### "Module not found"
→ Run `npm install` in the correct folder

---

## 📚 More Help

See `DATABASE_SETUP_GUIDE.md` for detailed explanations.
