# Complete Database Setup Guide - Step by Step

## 🎯 What You Need to Know

**Good News**: You DON'T need any external API keys to start! Everything runs locally on your computer.

---

## Step 1: Install PostgreSQL (5 minutes)

### For Windows:

1. **Download PostgreSQL**:
   - Visit: https://www.postgresql.org/download/windows/
   - Click "Download the installer"
   - Download PostgreSQL 16 (latest version)
   - File size: ~300MB

2. **Install PostgreSQL**:
   - Run the downloaded `.exe` file
   - Click "Next" → "Next"
   - **IMPORTANT - Set Password**:
     - When asked for password, enter: `postgres123`
     - Write this down! You'll need it later
   - Port: Keep `5432` (default)
   - Locale: Keep default
   - Click "Next" until installation completes
   - **Uncheck** "Stack Builder" at the end
   - Click "Finish"

3. **Verify Installation**:
   ```bash
   # Open Command Prompt (Win + R, type 'cmd')
   psql --version
   ```
   You should see: `psql (PostgreSQL) 16.x`

---

## Step 2: Create the Database (2 minutes)

### Method 1: Using pgAdmin (Easier - Recommended)

1. **Open pgAdmin 4** (installed with PostgreSQL)
   - Find it in Start Menu → PostgreSQL → pgAdmin 4

2. **Login**:
   - It will ask for "Master Password"
   - Enter the password you set: `postgres123`

3. **Create Database**:
   - In left sidebar, expand "Servers" → "PostgreSQL 16"
   - Right-click on "Databases"
   - Select "Create" → "Database..."
   - Database name: `scamguard`
   - Owner: `postgres`
   - Click "Save"

4. **Verify**:
   - You should see "scamguard" in the databases list

### Method 2: Using Command Line (Alternative)

```bash
# Open Command Prompt
psql -U postgres

# Enter password when prompted: postgres123

# Create database (type this):
CREATE DATABASE scamguard;

# You should see: CREATE DATABASE

# Exit:
\q
```

---

## Step 3: Configure Backend Environment Variables

### Edit apps/api/.env file

You already have this file open. Replace ALL content with this:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres123
DB_NAME=scamguard

# JWT Configuration (for user authentication)
JWT_SECRET=scamguard-super-secret-key-2024-change-in-production-abc123xyz789
JWT_EXPIRATION=7d

# Server Configuration
PORT=3001
NODE_ENV=development

# File Upload Configuration
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# CORS Configuration (allows frontend to connect)
CORS_ORIGIN=http://localhost:3000

# Rate Limiting (prevents spam)
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

**What each setting means**:
- `DB_PASSWORD=postgres123` - The password you set during PostgreSQL installation
- `JWT_SECRET` - A random string for security (already provided, you can keep it)
- `PORT=3001` - Backend will run on port 3001
- `CORS_ORIGIN` - Allows your frontend (port 3000) to connect

---

## Step 4: Configure Frontend Environment Variables

### Create apps/web/.env.local file

```bash
# In Command Prompt, run:
cd C:\Users\goudd\OneDrive\Desktop\UPI_Fraud_Detection\scamguard\apps\web
copy .env.local.example .env.local
```

### Edit apps/web/.env.local file

Open the file and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=ScamGuard
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**What each setting means**:
- `NEXT_PUBLIC_API_URL` - Where your backend API is running
- `NEXT_PUBLIC_APP_NAME` - Your app name (shown in browser)
- `NEXT_PUBLIC_APP_URL` - Where your frontend is running

---

## Step 5: Install Dependencies and Start

### Terminal 1 - Start Backend API

```bash
# Navigate to API folder
cd C:\Users\goudd\OneDrive\Desktop\UPI_Fraud_Detection\scamguard\apps\api

# Install dependencies
npm install

# Start the backend
npm run start:dev
```

**Wait for this message**:
```
🚀 Application is running on: http://localhost:3001/api
📚 Swagger documentation: http://localhost:3001/api/docs
```

### Terminal 2 - Start Frontend (Open NEW Command Prompt)

```bash
# Navigate to web folder
cd C:\Users\goudd\OneDrive\Desktop\UPI_Fraud_Detection\scamguard\apps\web

# Install dependencies
npm install

# Start the frontend
npm run dev
```

**Wait for this message**:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
```

---

## Step 6: Test Your Application

1. **Open Browser**: Go to http://localhost:3000
2. **You should see**: ScamGuard landing page
3. **Click "Get Started"** to create an account
4. **Register**:
   - Full Name: Test User
   - Email: test@example.com
   - Password: password123
   - Click "Create Account"
5. **Login** with your credentials
6. **You're in!** You should see the dashboard

---

## 🔑 API Keys Explained - What You DON'T Need (Yet)

### Currently NOT Required (App works without these):

1. **Google OAuth** - For "Sign in with Google"
   - Not implemented yet
   - App works with email/password

2. **Facebook OAuth** - For "Sign in with Facebook"
   - Not implemented yet
   - App works with email/password

3. **AWS S3** - For cloud image storage
   - Images stored locally in `uploads` folder
   - Works fine for development

4. **SendGrid/Mailgun** - For sending emails
   - Email verification not implemented yet
   - Registration works without it

5. **Twilio** - For SMS verification
   - SMS verification not implemented yet
   - Registration works without it

### What IS Required (Already Configured):

✅ **PostgreSQL Database** - You just set this up!
✅ **JWT_SECRET** - Already in your .env file
✅ **CORS_ORIGIN** - Already configured

---

## 🎉 You're Done! No External APIs Needed!

Your app is now fully functional with:
- ✅ User registration and login
- ✅ Create fraud reports
- ✅ Search for scams
- ✅ Vote and verify reports
- ✅ View dashboard and statistics

---

## 🐛 Troubleshooting

### Problem: "Cannot connect to database"

**Solution**:
1. Check if PostgreSQL is running:
   ```bash
   # Windows
   services.msc
   # Look for "postgresql-x64-16" - should be "Running"
   ```

2. Verify password in `.env` matches your PostgreSQL password

3. Verify database exists:
   ```bash
   psql -U postgres -l
   # Should show "scamguard" in the list
   ```

### Problem: "Port 3001 already in use"

**Solution**:
```bash
# Find and kill the process
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

### Problem: "Module not found"

**Solution**:
```bash
# Delete node_modules and reinstall
cd apps/api
rmdir /s node_modules
npm install
```

---

## 📞 Need Help?

If you encounter any issues:
1. Check the error message in the terminal
2. Make sure PostgreSQL is running
3. Verify all passwords match
4. Ensure ports 3000 and 3001 are free

---

## 🚀 Next Steps (Optional)

Once your app is running, you can:
1. Create test reports
2. Search for phone numbers
3. Vote on reports
4. Explore the API docs at http://localhost:3001/api/docs

**You don't need any external API keys to do all of this!**
