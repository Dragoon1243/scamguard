# ✅ Vercel Deployment Checklist

Use this checklist to track your deployment progress.

## Before You Start

- [ ] I have a GitHub account
- [ ] I have a Vercel account (https://vercel.com)
- [ ] I have a Railway account (https://railway.app)
- [ ] My application works locally

---

## Step 1: Push to GitHub

- [ ] Initialize git repository
- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Verify code is visible on GitHub

**Commands:**
```bash
cd c:\Users\goudd\OneDrive\Desktop\UPI_Fraud_Detection\scamguard
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/scamguard.git
git push -u origin main
```

---

## Step 2: Create Database (Vercel Postgres)

- [ ] Go to Vercel Dashboard → Storage
- [ ] Create new Postgres database
- [ ] Name it: `scamguard-db`
- [ ] Copy all connection credentials
- [ ] Keep credentials tab open

**Credentials needed:**
- POSTGRES_HOST
- POSTGRES_USER
- POSTGRES_PASSWORD
- POSTGRES_DATABASE

---

## Step 3: Deploy Backend (Railway)

- [ ] Sign up at Railway.app with GitHub
- [ ] Create new project from GitHub repo
- [ ] Configure root directory: `apps/api`
- [ ] Set build command: `npm install && npm run build`
- [ ] Set start command: `npm run start:prod`
- [ ] Add environment variables (see below)
- [ ] Copy Railway URL (e.g., `xxx.up.railway.app`)
- [ ] Test API docs at: `https://your-url.up.railway.app/api/docs`

**Environment Variables for Railway:**
```
NODE_ENV=production
PORT=3001
DB_HOST=[from Vercel Postgres]
DB_PORT=5432
DB_USERNAME=[from Vercel Postgres]
DB_PASSWORD=[from Vercel Postgres]
DB_NAME=[from Vercel Postgres]
JWT_SECRET=[generate random 32+ character string]
JWT_EXPIRATION=7d
CORS_ORIGIN=http://localhost:3000
```

---

## Step 4: Deploy Frontend (Vercel)

- [ ] Go to Vercel Dashboard
- [ ] Click "Add New" → "Project"
- [ ] Import GitHub repository
- [ ] Set root directory: `apps/web`
- [ ] Add environment variable: `NEXT_PUBLIC_API_URL`
- [ ] Set value to: `https://your-railway-url.up.railway.app/api`
- [ ] Click Deploy
- [ ] Wait for deployment to complete
- [ ] Copy Vercel URL (e.g., `your-app.vercel.app`)

---

## Step 5: Update CORS

- [ ] Go back to Railway
- [ ] Update `CORS_ORIGIN` to your Vercel URL
- [ ] Example: `https://your-app.vercel.app`
- [ ] Save and wait for redeploy

---

## Step 6: Test Everything

- [ ] Visit your Vercel URL
- [ ] Register a new account
- [ ] Login successfully
- [ ] Access dashboard
- [ ] Create a test report (with image)
- [ ] Search functionality works
- [ ] All pages load correctly
- [ ] No console errors

---

## Optional: Set Up File Storage (Cloudinary)

- [ ] Sign up at Cloudinary.com
- [ ] Get Cloud Name, API Key, API Secret
- [ ] Add to Railway environment variables
- [ ] Update backend code to use Cloudinary
- [ ] Redeploy backend

---

## Your Live URLs

After completion, write down your URLs:

- **Frontend:** https://_________________.vercel.app
- **Backend:** https://_________________.up.railway.app
- **API Docs:** https://_________________.up.railway.app/api/docs

---

## 🎉 Deployment Complete!

Once all checkboxes are checked, your app is live!

**Share your app with others:**
- Frontend URL: _________________________
- Tell people to register and start reporting scams!

---

## Need Help?

- See **VERCEL_DEPLOYMENT_STEPS.md** for detailed instructions
- Check **DEPLOYMENT_GUIDE.md** for troubleshooting
- Review logs in Vercel and Railway dashboards
