# ScamGuard - Deployment Guide

This guide covers deploying ScamGuard to production environments.

## Table of Contents

1. [Backend Deployment](#backend-deployment)
2. [Frontend Deployment](#frontend-deployment)
3. [Database Setup](#database-setup)
4. [Environment Variables](#environment-variables)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Monitoring](#monitoring)

## Backend Deployment

### Option 1: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd apps/api
   heroku create scamguard-api
   ```

4. **Add PostgreSQL**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

5. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=your-production-secret
   heroku config:set CORS_ORIGIN=https://your-frontend-domain.com
   ```

6. **Deploy**
   ```bash
   git push heroku main
   ```

### Option 2: DigitalOcean App Platform

1. Connect your GitHub repository
2. Select the `apps/api` directory
3. Configure environment variables
4. Deploy

### Option 3: AWS EC2

1. Launch EC2 instance (Ubuntu 22.04)
2. Install Node.js and PostgreSQL
3. Clone repository
4. Install dependencies
5. Set up PM2 for process management
6. Configure Nginx as reverse proxy
7. Set up SSL with Let's Encrypt

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start dist/main.js --name scamguard-api

# Save PM2 configuration
pm2 save
pm2 startup
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd apps/web
   vercel
   ```

3. **Set Environment Variables** in Vercel Dashboard:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_APP_NAME`

### Option 2: Netlify

1. Connect GitHub repository
2. Configure build settings:
   - Build command: `cd apps/web && npm run build`
   - Publish directory: `apps/web/.next`
3. Set environment variables
4. Deploy

### Option 3: AWS Amplify

1. Connect repository
2. Configure build settings
3. Set environment variables
4. Deploy

## Database Setup

### Production PostgreSQL

#### Heroku Postgres

Automatically configured when using Heroku.

#### AWS RDS

1. Create RDS PostgreSQL instance
2. Configure security groups
3. Update connection string in environment variables

#### DigitalOcean Managed Database

1. Create managed PostgreSQL database
2. Add trusted sources
3. Update connection string

### Database Migrations

For production, disable `synchronize` and use migrations:

```typescript
// apps/api/src/database/database.module.ts
synchronize: false, // Disable auto-sync in production
```

Create and run migrations:

```bash
npm run typeorm migration:generate -- -n InitialMigration
npm run typeorm migration:run
```

## Environment Variables

### Backend (.env)

```env
# Production settings
NODE_ENV=production
PORT=3001

# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# JWT
JWT_SECRET=your-super-secret-production-key
JWT_EXPIRATION=7d

# CORS
CORS_ORIGIN=https://scamguard.com

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# Rate Limiting
RATE_LIMIT_TTL=60
RATE_LIMIT_MAX=100
```

### Frontend (.env.production)

```env
NEXT_PUBLIC_API_URL=https://api.scamguard.com/api
NEXT_PUBLIC_APP_NAME=ScamGuard
NEXT_PUBLIC_APP_URL=https://scamguard.com
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "scamguard-api"
          heroku_email: "your-email@example.com"
          appdir: "apps/api"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./apps/web
```

## Monitoring

### Application Monitoring

#### Sentry

1. Install Sentry:
   ```bash
   npm install @sentry/node @sentry/nextjs
   ```

2. Configure Sentry in both backend and frontend

#### LogRocket

For frontend monitoring and session replay.

### Infrastructure Monitoring

- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Performance**: New Relic, Datadog
- **Logs**: Papertrail, Loggly

### Health Checks

Add health check endpoint:

```typescript
// apps/api/src/health/health.controller.ts
@Get('health')
healthCheck() {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
}
```

## SSL/TLS

### Let's Encrypt (Free)

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d api.scamguard.com
```

### Cloudflare

Use Cloudflare for:
- SSL/TLS
- DDoS protection
- CDN
- DNS management

## Backup Strategy

### Database Backups

#### Automated Backups

```bash
# Daily backup script
#!/bin/bash
pg_dump -h localhost -U postgres scamguard > backup_$(date +%Y%m%d).sql
```

#### Heroku Backups

```bash
heroku pg:backups:schedule --at '02:00 America/Los_Angeles' --app scamguard-api
```

### File Uploads Backup

Use cloud storage:
- AWS S3
- Google Cloud Storage
- DigitalOcean Spaces

## Scaling

### Horizontal Scaling

- Use load balancer (Nginx, AWS ELB)
- Deploy multiple instances
- Use Redis for session management

### Database Scaling

- Read replicas
- Connection pooling
- Query optimization

### Caching

- Redis for API caching
- CDN for static assets
- Browser caching headers

## Security Checklist

- [ ] Enable HTTPS
- [ ] Set secure environment variables
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Use strong JWT secrets
- [ ] Enable database encryption
- [ ] Set up firewall rules
- [ ] Regular security updates
- [ ] Enable audit logging
- [ ] Implement backup strategy

## Post-Deployment

1. **Test all endpoints**
2. **Monitor error rates**
3. **Check performance metrics**
4. **Verify database connections**
5. **Test user flows**
6. **Monitor resource usage**

## Rollback Plan

If deployment fails:

1. **Heroku**: `heroku releases:rollback`
2. **Vercel**: Revert to previous deployment in dashboard
3. **Manual**: Keep previous version tagged in Git

## Support

For deployment issues:
- Check logs: `heroku logs --tail`
- Monitor dashboards
- Contact support team

---

**Last Updated**: 2024-01-15
