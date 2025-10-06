# ScamGuard - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **PostgreSQL** >= 14
- **Git**

## Quick Start Guide

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/scamguard.git
cd scamguard
```

### 2. Install Dependencies

```bash
npm install
```

This will install dependencies for all workspaces (apps and packages).

### 3. Database Setup

#### Create PostgreSQL Database

```bash
# Using psql
psql -U postgres
CREATE DATABASE scamguard;
\q
```

Or using pgAdmin or any PostgreSQL client.

### 4. Configure Environment Variables

#### Backend API (.env)

```bash
cd apps/api
cp .env.example .env
```

Edit `apps/api/.env`:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_NAME=scamguard

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-use-long-random-string
JWT_EXPIRATION=7d

# Server
PORT=3001
NODE_ENV=development

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# CORS
CORS_ORIGIN=http://localhost:3000
```

#### Web Frontend (.env.local)

```bash
cd ../web
cp .env.local.example .env.local
```

Edit `apps/web/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=ScamGuard
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Start Development Servers

Open **two terminal windows**:

#### Terminal 1 - Start Backend API

```bash
cd apps/api
npm install
npm run start:dev
```

The API will be available at: `http://localhost:3001/api`
Swagger documentation: `http://localhost:3001/api/docs`

#### Terminal 2 - Start Web Frontend

```bash
cd apps/web
npm install
npm run dev
```

The web app will be available at: `http://localhost:3000`

### 6. Verify Installation

1. Open your browser and navigate to `http://localhost:3000`
2. You should see the ScamGuard landing page
3. Click "Get Started" to create an account
4. Register a new user
5. Login and explore the dashboard

## Project Structure

```
scamguard/
├── apps/
│   ├── api/                    # NestJS Backend API
│   │   ├── src/
│   │   │   ├── auth/          # Authentication module
│   │   │   ├── users/         # Users module
│   │   │   ├── reports/       # Reports module
│   │   │   ├── comments/      # Comments module
│   │   │   └── database/      # Database configuration
│   │   ├── .env.example
│   │   └── package.json
│   │
│   ├── web/                    # Next.js Web Application
│   │   ├── src/
│   │   │   ├── app/           # Next.js 14 App Router
│   │   │   ├── components/    # React components
│   │   │   └── lib/           # Utilities and API client
│   │   ├── .env.local.example
│   │   └── package.json
│   │
│   └── mobile/                 # React Native Mobile App (Coming Soon)
│
├── packages/
│   ├── types/                  # Shared TypeScript types
│   └── ui/                     # Shared UI components (Coming Soon)
│
├── package.json                # Root package.json
├── README.md
└── SETUP.md                    # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Reports
- `GET /api/reports` - Get all reports (paginated)
- `POST /api/reports` - Create new report
- `GET /api/reports/:id` - Get report by ID
- `PATCH /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report
- `POST /api/reports/:id/vote` - Vote on report
- `POST /api/reports/:id/verify` - Verify report
- `GET /api/reports/search/phone/:number` - Search by phone
- `GET /api/reports/search/upi/:upiId` - Search by UPI ID
- `GET /api/reports/stats` - Get community stats

### Users
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update user profile
- `GET /api/users/stats` - Get user statistics

### Comments
- `POST /api/comments` - Create comment
- `GET /api/comments/report/:reportId` - Get comments for report
- `PATCH /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment

## Testing the Application

### Create a Test User

1. Navigate to `http://localhost:3000/register`
2. Fill in the registration form:
   - Full Name: John Doe
   - Email: john@example.com
   - Password: password123
3. Click "Create Account"
4. You'll be redirected to login page
5. Login with your credentials

### Create a Test Report

1. After logging in, click "Report a Scam" from the dashboard
2. Fill in the report form:
   - Scam Type: UPI Fraud
   - Phone Number: +1234567890
   - Description: Received fraudulent UPI request
   - Amount: 5000
3. Submit the report
4. View your report in the dashboard

### Search for Reports

1. Use the search bar on the dashboard
2. Enter a phone number or UPI ID
3. View search results with risk indicators

## Troubleshooting

### Database Connection Issues

**Error:** `ECONNREFUSED` or `Connection refused`

**Solution:**
1. Ensure PostgreSQL is running:
   ```bash
   # On Windows (if installed as service)
   net start postgresql-x64-14
   
   # On macOS
   brew services start postgresql
   
   # On Linux
   sudo systemctl start postgresql
   ```
2. Verify database credentials in `.env`
3. Check if database exists:
   ```bash
   psql -U postgres -l
   ```

### Port Already in Use

**Error:** `Port 3000 is already in use` or `Port 3001 is already in use`

**Solution:**
1. Find and kill the process using the port:
   ```bash
   # On Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # On macOS/Linux
   lsof -ti:3000 | xargs kill -9
   ```
2. Or change the port in the respective `.env` file

### Module Not Found Errors

**Error:** `Cannot find module '@scamguard/types'`

**Solution:**
1. Ensure all dependencies are installed:
   ```bash
   npm install
   ```
2. Build the types package:
   ```bash
   cd packages/types
   npm run build
   ```

### JWT Token Issues

**Error:** `Unauthorized` or `Invalid token`

**Solution:**
1. Clear browser localStorage
2. Logout and login again
3. Ensure JWT_SECRET is set in backend `.env`

## Development Tips

### Hot Reload

Both the backend and frontend support hot reload:
- Backend: Changes to TypeScript files will automatically restart the server
- Frontend: Changes to React components will hot reload in the browser

### Database Migrations

The backend uses TypeORM with `synchronize: true` in development, which automatically syncs the database schema. For production, you should use proper migrations.

### API Documentation

Access interactive API documentation at:
`http://localhost:3001/api/docs`

This Swagger UI allows you to:
- View all available endpoints
- Test API calls directly from the browser
- See request/response schemas

### Debugging

#### Backend Debugging
```bash
cd apps/api
npm run start:debug
```

Then attach your debugger to port 9229.

#### Frontend Debugging
Use React Developer Tools browser extension and Next.js built-in debugging.

## Next Steps

1. **Customize the Application**
   - Update branding and colors in `tailwind.config.js`
   - Modify email templates
   - Add your logo

2. **Add More Features**
   - Implement email verification
   - Add social login (Google, Facebook)
   - Create admin panel
   - Add real-time notifications

3. **Deploy to Production**
   - Set up CI/CD pipeline
   - Deploy backend to Heroku/AWS/DigitalOcean
   - Deploy frontend to Vercel/Netlify
   - Set up production database
   - Configure environment variables

4. **Mobile App Development**
   - Set up React Native project
   - Implement mobile-specific features
   - Build and publish to app stores

## Support

For issues and questions:
- GitHub Issues: https://github.com/yourusername/scamguard/issues
- Email: support@scamguard.com
- Documentation: https://docs.scamguard.com

## License

MIT License - see LICENSE file for details
