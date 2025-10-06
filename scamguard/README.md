# ScamGuard - Community-Driven Fraud Prevention Platform

ScamGuard is a comprehensive full-stack application designed to help communities report, track, and prevent fraud. Similar to Truecaller but focused on scam prevention, it provides a platform for users to share and verify information about fraudulent activities.

## 🚀 Features

### Core Features
- **User Authentication System** - Secure registration, login, and profile management
- **Fraud Reporting System** - Report scams with detailed information and evidence
- **Search & Verification** - Look up phone numbers, UPI IDs, and names
- **Community Interaction** - Rate, comment, and verify reports
- **Real-time Alerts** - Get notified about high-risk numbers in your area
- **Analytics Dashboard** - Track community impact and statistics

### Advanced Features
- **Multi-platform Support** - Web, iOS, and Android applications
- **Image Upload** - Attach screenshots and evidence to reports
- **Trust Score System** - User credibility tracking
- **Advanced Search** - Filter by date, scam type, location, and more
- **Educational Resources** - Learn about common scams and prevention tips
- **API Integration** - Connect with banking and government databases

## 📁 Project Structure

```
scamguard/
├── apps/
│   ├── web/                 # Next.js web application
│   ├── mobile/              # React Native mobile app
│   └── api/                 # NestJS backend API
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── types/               # Shared TypeScript types
│   └── config/              # Shared configurations
└── README.md
```

## 🛠️ Technology Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for database management
- **PostgreSQL** - Primary database
- **JWT** - Authentication
- **Swagger** - API documentation

### Web Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Axios** - HTTP client

### Mobile App
- **React Native** - Cross-platform mobile development
- **React Navigation** - Navigation library
- **React Query** - Data management
- **AsyncStorage** - Local storage

## 🚦 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/scamguard.git
cd scamguard
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up the database**
```bash
# Create a PostgreSQL database
createdb scamguard

# Update the connection string in apps/api/.env
```

4. **Configure environment variables**

Create `.env` files in each app directory:

**apps/api/.env**
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=scamguard

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server
PORT=3001
NODE_ENV=development

# File Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# CORS
CORS_ORIGIN=http://localhost:3000
```

**apps/web/.env.local**
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=ScamGuard
```

5. **Start the development servers**

```bash
# Terminal 1 - Start the API server
npm run dev:api

# Terminal 2 - Start the web app
npm run dev:web
```

The API will be available at `http://localhost:3001`
The web app will be available at `http://localhost:3000`

### Running the Mobile App

```bash
cd apps/mobile

# For iOS
npx react-native run-ios

# For Android
npx react-native run-android
```

## 📚 API Documentation

Once the API server is running, visit `http://localhost:3001/api/docs` for interactive Swagger documentation.

### Key Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

#### Reports
- `GET /api/reports` - Get all reports (paginated)
- `POST /api/reports` - Create a new report
- `GET /api/reports/:id` - Get report by ID
- `PATCH /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report
- `POST /api/reports/:id/vote` - Vote on a report
- `POST /api/reports/:id/verify` - Verify a report
- `GET /api/reports/search/phone/:number` - Search by phone number
- `GET /api/reports/search/upi/:upiId` - Search by UPI ID

#### Users
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update user profile
- `GET /api/users/stats` - Get user statistics

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (User, Moderator, Admin)
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS protection
- SQL injection prevention
- XSS protection

## 🧪 Testing

```bash
# Run all tests
npm test

# Run API tests
cd apps/api && npm test

# Run web tests
cd apps/web && npm test
```

## 📦 Building for Production

```bash
# Build all apps
npm run build

# Build specific app
cd apps/web && npm run build
cd apps/api && npm run build
```

## 🚀 Deployment

**📖 See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed production deployment instructions.**

### Quick Overview

#### Backend (NestJS API)
- **Recommended**: Railway or Render
- Set up PostgreSQL database (Vercel Postgres, Neon, or Supabase)
- Configure environment variables
- Enable HTTPS

#### Web Frontend (Next.js)
- **Recommended**: Vercel
- Configure `NEXT_PUBLIC_API_URL` environment variable
- Automatic deployments from GitHub
- Custom domain support

#### Database
- **Options**: Vercel Postgres, Neon, Supabase
- All offer free tiers for development
- SSL/TLS encryption enabled
- Automatic backups

#### File Storage
- **Recommended**: Cloudinary (free tier: 25GB)
- Alternative: AWS S3
- Handles image uploads for scam reports

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Inspired by Truecaller's community-driven approach
- Built with modern web technologies
- Thanks to the open-source community

## 📞 Support

For support, email support@scamguard.com or join our Slack channel.

## 🗺️ Roadmap

- [ ] AI-powered scam detection
- [ ] Browser extension for real-time website checking
- [ ] Integration with banking APIs
- [ ] Machine learning for fraud pattern recognition
- [ ] Multi-language support
- [ ] Advanced analytics and reporting
- [ ] Community moderation tools
- [ ] Gamification features

---

**Built with ❤️ by the ScamGuard Team**
