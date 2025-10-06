# 🚀 Deploy ScamGuard to Vercel - Step by Step Guide

Follow these exact steps to deploy your ScamGuard application to Vercel.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- [ ] GitHub account
- [ ] Vercel account (sign up at https://vercel.com)
- [ ] Your code pushed to GitHub
- [ ] PostgreSQL database ready (we'll set this up)

---

## Part 1: Push Your Code to GitHub

### Step 1: Initialize Git (if not already done)

```bash
cd c:\Users\goudd\OneDrive\Desktop\UPI_Fraud_Detection\scamguard

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ScamGuard application"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `scamguard` or `upi-fraud-detection`
3. Make it **Public** or **Private** (your choice)
4. **DO NOT** initialize with README (we already have one)
5. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/scamguard.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Part 2: Set Up Database (Vercel Postgres)

### Step 1: Create Vercel Postgres Database

1. Go to https://vercel.com/dashboard
2. Click on **"Storage"** tab
3. Click **"Create Database"**
4. Select **"Postgres"**
5. Database name: `scamguard-db`
6. Region: Choose closest to you (e.g., `Washington, D.C., USA`)
7. Click **"Create"**

### Step 2: Get Database Credentials

After creation, you'll see connection details:
- `POSTGRES_URL`
- `POSTGRES_PRISMA_URL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_USER`
- `POSTGRES_HOST`
- `POSTGRES_PASSWORD`
- `POSTGRES_DATABASE`

**Keep this tab open - you'll need these values!**

---

## Part 3: Deploy Backend API to Railway

### Why Railway for Backend?
Vercel is great for frontend but has limitations for backend APIs. Railway is perfect for NestJS.

### Step 1: Sign Up for Railway

1. Go to https://railway.app
2. Click **"Login"** → **"Login with GitHub"**
3. Authorize Railway

### Step 2: Create New Project

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your `scamguard` repository
4. Click **"Deploy Now"**

### Step 3: Configure Railway Service

1. After deployment starts, click on your service
2. Go to **"Settings"** tab
3. **Root Directory**: `apps/api`
4. **Build Command**: `npm install && npm run build`
5. **Start Command**: `npm run start:prod`
6. Click **"Save"**

### Step 4: Add Environment Variables

1. Go to **"Variables"** tab
2. Click **"New Variable"** and add these one by one:

```bash
NODE_ENV=production
PORT=3001

# Database - Use values from Vercel Postgres
DB_HOST=your-vercel-postgres-host
DB_PORT=5432
DB_USERNAME=your-vercel-postgres-user
DB_PASSWORD=your-vercel-postgres-password
DB_NAME=your-vercel-postgres-database

# JWT Secret (generate a random string)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters-long
JWT_EXPIRATION=7d

# CORS - We'll update this after deploying frontend
CORS_ORIGIN=http://localhost:3000
```

**To generate a secure JWT_SECRET:**
```bash
# In PowerShell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

### Step 5: Get Your Backend URL

1. Go to **"Settings"** tab
2. Under **"Domains"**, you'll see a URL like: `your-app.up.railway.app`
3. **Copy this URL** - you'll need it for the frontend!

### Step 6: Test Your Backend

Visit: `https://your-app.up.railway.app/api/docs`

You should see the Swagger API documentation!

---

## Part 4: Deploy Frontend to Vercel

### Step 1: Import Project to Vercel

1. Go to https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. Click **"Import"** next to your GitHub repository
4. Click **"Import"**

### Step 2: Configure Build Settings

**Framework Preset:** Next.js (should be auto-detected)

**Root Directory:** Click **"Edit"** and set to: `apps/web`

**Build Command:** (leave default) `npm run build`

**Output Directory:** (leave default) `.next`

**Install Command:** (leave default) `npm install`

### Step 3: Add Environment Variables

Click **"Environment Variables"** and add:

**Variable Name:** `NEXT_PUBLIC_API_URL`
**Value:** `https://your-railway-app.up.railway.app/api`
(Replace with your actual Railway URL from Part 3, Step 5)

Click **"Add"**

### Step 4: Deploy!

1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. You'll get a URL like: `https://your-app.vercel.app`

---

## Part 5: Update CORS Settings

Now that you have your Vercel URL, update the backend CORS:

1. Go back to **Railway Dashboard**
2. Click on your service
3. Go to **"Variables"** tab
4. Find `CORS_ORIGIN`
5. Update it to: `https://your-app.vercel.app`
6. Click **"Save"**
7. Railway will automatically redeploy

---

## Part 6: Connect Database to Backend

The database should already be connected via the environment variables. Let's verify:

### Step 1: Check Railway Logs

1. In Railway, go to **"Deployments"** tab
2. Click on the latest deployment
3. Check logs for:
   - ✅ "Application is running on..."
   - ✅ Database connection successful
   - ❌ Any errors

### Step 2: Test Database Connection

Visit your backend: `https://your-railway-app.up.railway.app/api/docs`

Try the `/api/auth/register` endpoint:
1. Click on **"POST /api/auth/register"**
2. Click **"Try it out"**
3. Fill in test data:
```json
{
  "email": "test@example.com",
  "password": "Test1234!",
  "fullName": "Test User"
}
```
4. Click **"Execute"**
5. Should return **201 Created** with user data

---

## Part 7: Final Testing

### Test Your Live Application

1. **Visit your Vercel URL:** `https://your-app.vercel.app`

2. **Test Registration:**
   - Click "Get Started"
   - Fill in registration form
   - Submit
   - Should redirect to login

3. **Test Login:**
   - Enter your credentials
   - Should redirect to dashboard

4. **Test Report Creation:**
   - Click "Report a Scam"
   - Fill in all fields
   - Upload at least 1 image
   - Submit
   - Should see success message

5. **Test Search:**
   - Go to Search page
   - Search for a number
   - Should show results or "no reports found"

---

## 🎉 Success Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel Postgres database created
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured
- [ ] CORS updated
- [ ] Can register new users
- [ ] Can login
- [ ] Can create reports
- [ ] Can search
- [ ] All pages load correctly

---

## 🐛 Troubleshooting

### Frontend shows "Network Error"
- Check `NEXT_PUBLIC_API_URL` in Vercel environment variables
- Verify Railway backend is running
- Check Railway logs for errors

### "CORS Error" in browser console
- Update `CORS_ORIGIN` in Railway to match your Vercel URL
- Make sure there's no trailing slash
- Redeploy Railway after changing

### Database connection fails
- Verify all DB_ environment variables in Railway
- Check Vercel Postgres is running
- Ensure database allows external connections

### Images not uploading
- For production, you need Cloudinary or S3
- See DEPLOYMENT_GUIDE.md for file storage setup

---

## 📱 Your Live URLs

After deployment, you'll have:

- **Frontend:** `https://your-app.vercel.app`
- **Backend API:** `https://your-app.up.railway.app/api`
- **API Docs:** `https://your-app.up.railway.app/api/docs`
- **Database:** Managed by Vercel Postgres

---

## 🔄 Continuous Deployment

Both Vercel and Railway support automatic deployments:

- **Push to GitHub** → Automatic deployment
- **Pull Request** → Preview deployment
- **Merge to main** → Production deployment

---

## 💡 Next Steps

1. **Custom Domain:** Add your own domain in Vercel settings
2. **File Storage:** Set up Cloudinary for image uploads (see DEPLOYMENT_GUIDE.md)
3. **Monitoring:** Enable Vercel Analytics
4. **Security:** Review environment variables
5. **Backup:** Set up database backups in Vercel Postgres

---

## 📞 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app
- **Check logs** in both platforms for detailed error messages

---

**🎊 Congratulations! Your ScamGuard app is now live in production!**

Share your app: `https://your-app.vercel.app`
