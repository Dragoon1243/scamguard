# ScamGuard - Production Deployment Guide

## 🚀 Overview

This guide will help you deploy ScamGuard to production using:
- **Frontend (Next.js)**: Vercel
- **Backend (NestJS API)**: Railway / Render / Heroku
- **Database**: Vercel Postgres / Neon / Supabase
- **File Storage**: Cloudinary / AWS S3 (for uploaded images)

---

## 📋 Prerequisites

1. GitHub account
2. Vercel account (free tier available)
3. Railway/Render account (for backend)
4. PostgreSQL database provider account

---

## Part 1: Database Setup (Choose One)

### Option A: Vercel Postgres (Recommended for Vercel deployments)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click on "Storage" → "Create Database"
3. Select "Postgres"
4. Choose a name and region
5. Copy the connection details:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

### Option B: Neon (Free PostgreSQL)

1. Go to [Neon.tech](https://neon.tech)
2. Sign up and create a new project
3. Copy the connection string
4. Format: `postgresql://user:password@host/database?sslmode=require`

### Option C: Supabase (Free PostgreSQL + More)

1. Go to [Supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string (URI format)

---

## Part 2: Backend Deployment (NestJS API)

### Option A: Railway (Recommended - Easy & Free Tier)

1. **Push your code to GitHub** (if not already done)

2. **Go to [Railway.app](https://railway.app)**
   - Sign up with GitHub
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure the deployment**
   - Root directory: `apps/api`
   - Build command: `npm install && npm run build`
   - Start command: `npm run start:prod`

4. **Add Environment Variables** (Settings → Variables):
   ```
   NODE_ENV=production
   PORT=3001
   
   # Database (use your PostgreSQL connection string)
   DB_HOST=your-db-host
   DB_PORT=5432
   DB_USERNAME=your-db-username
   DB_PASSWORD=your-db-password
   DB_NAME=scamguard
   
   # JWT Secret (generate a strong random string)
   JWT_SECRET=your-super-secret-jwt-key-change-this
   JWT_EXPIRATION=7d
   
   # CORS (your Vercel frontend URL)
   CORS_ORIGIN=https://your-app.vercel.app
   ```

5. **Generate Domain**
   - Railway will auto-generate a domain like: `your-app.up.railway.app`
   - Copy this URL - you'll need it for the frontend

### Option B: Render

1. Go to [Render.com](https://render.com)
2. Create a new "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Root Directory: `apps/api`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run start:prod`
5. Add the same environment variables as above

---

## Part 3: File Storage Setup (For Uploaded Images)

### Option A: Cloudinary (Recommended - Free Tier)

1. **Sign up at [Cloudinary.com](https://cloudinary.com)**

2. **Get your credentials** from Dashboard:
   - Cloud Name
   - API Key
   - API Secret

3. **Update Backend Code** - Install Cloudinary:
   ```bash
   cd apps/api
   npm install cloudinary multer-storage-cloudinary
   ```

4. **Add to environment variables**:
   ```
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   ```

### Option B: AWS S3

1. Create an S3 bucket
2. Get AWS credentials (Access Key ID & Secret)
3. Install AWS SDK: `npm install @aws-sdk/client-s3 multer-s3`
4. Add credentials to environment variables

---

## Part 4: Frontend Deployment (Next.js on Vercel)

1. **Push your code to GitHub** (if not already done)

2. **Go to [Vercel Dashboard](https://vercel.com)**
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure the deployment**:
   - Framework Preset: **Next.js**
   - Root Directory: `apps/web`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

4. **Add Environment Variables**:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
   ```
   *(Replace with your actual backend URL from Railway/Render)*

5. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy your app
   - You'll get a URL like: `https://your-app.vercel.app`

6. **Update Backend CORS**:
   - Go back to Railway/Render
   - Update `CORS_ORIGIN` environment variable with your Vercel URL
   - Redeploy the backend

---

## Part 5: Database Migration

After deploying the backend, the database tables will be automatically created on first run (thanks to TypeORM's `synchronize: true` in development).

**For Production (Recommended)**:

1. **Disable auto-sync** in production:
   - Update `apps/api/src/database/database.module.ts`
   - Change `synchronize: configService.get('NODE_ENV') !== 'production'`

2. **Run migrations manually**:
   ```bash
   # Connect to your production database
   psql "your-production-database-url"
   
   # Tables will be created automatically on first API call
   # OR create them manually using TypeORM migrations
   ```

---

## Part 6: Post-Deployment Checklist

### ✅ Frontend (Vercel)
- [ ] App loads successfully
- [ ] Can register a new account
- [ ] Can login
- [ ] All pages load (home, dashboard, search, reports, learn)
- [ ] Beautiful backgrounds are visible

### ✅ Backend (Railway/Render)
- [ ] API is accessible at `/api/docs` (Swagger)
- [ ] Database connection is working
- [ ] Can create users
- [ ] Can create reports
- [ ] File uploads work

### ✅ Database
- [ ] Tables are created
- [ ] Can insert and query data
- [ ] Connection is secure (SSL enabled)

### ✅ Security
- [ ] JWT_SECRET is a strong random string
- [ ] Database credentials are secure
- [ ] CORS is configured correctly
- [ ] Environment variables are not exposed

---

## 🔧 Environment Variables Summary

### Backend (.env)
```bash
NODE_ENV=production
PORT=3001

# Database
DB_HOST=your-db-host
DB_PORT=5432
DB_USERNAME=your-username
DB_PASSWORD=your-password
DB_NAME=scamguard

# JWT
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters
JWT_EXPIRATION=7d

# CORS
CORS_ORIGIN=https://your-frontend.vercel.app

# File Storage (if using Cloudinary)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### Frontend (.env.local or Vercel Environment Variables)
```bash
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app/api
```

---

## 📱 Testing Production Deployment

1. **Visit your Vercel URL**: `https://your-app.vercel.app`
2. **Register a new account**
3. **Login**
4. **Create a test report** with image upload
5. **Search for the report**
6. **Check all pages work**

---

## 🐛 Troubleshooting

### Frontend can't connect to Backend
- Check `NEXT_PUBLIC_API_URL` is correct
- Verify backend is running (visit `/api/docs`)
- Check CORS settings on backend

### Database connection fails
- Verify database credentials
- Check if database allows external connections
- Ensure SSL is enabled if required

### File uploads fail
- Check file storage configuration (Cloudinary/S3)
- Verify upload directory exists (for local storage)
- Check file size limits

### 404 errors on refresh
- Vercel handles this automatically for Next.js
- No additional configuration needed

---

## 🔄 Continuous Deployment

Both Vercel and Railway support automatic deployments:

1. **Push to GitHub** → Automatic deployment
2. **Pull Request** → Preview deployment
3. **Merge to main** → Production deployment

---

## 💰 Cost Estimates

### Free Tier (Good for testing/small projects)
- **Vercel**: Free (Hobby plan)
- **Railway**: $5/month credit (enough for small apps)
- **Neon/Supabase**: Free tier available
- **Cloudinary**: Free tier (25GB storage, 25GB bandwidth)

### Paid (For production/scaling)
- **Vercel Pro**: $20/month
- **Railway**: Pay as you go (~$5-20/month)
- **Database**: $10-50/month depending on usage
- **Cloudinary**: $99/month for more storage

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [NestJS Deployment](https://docs.nestjs.com/deployment)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [PostgreSQL Best Practices](https://www.postgresql.org/docs/current/index.html)

---

## 🎉 You're Done!

Your ScamGuard application is now live in production! 

**Share your app**: `https://your-app.vercel.app`

For any issues, check the logs:
- **Vercel**: Dashboard → Your Project → Deployments → View Logs
- **Railway**: Dashboard → Your Service → Deployments → View Logs
