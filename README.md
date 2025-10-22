# Bangkeut AI Pro

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![PHP Version](https://img.shields.io/badge/php-%3E%3D8.4.5-purple)](https://php.net/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)

Bangkeut AI Pro is a comprehensive full-stack application designed to provide AI-powered services across multiple platforms. This project integrates a robust backend API, a modern web frontend, a PHP-based web application, and a mobile app using Kotlin Multiplatform Mobile (KMM). The goal is to deliver a seamless user experience with advanced features like authentication, role-based access, and offline capabilities.

## 🌟 Features

### Core Features

- **Secure Authentication**: Argon2 password hashing, JWT tokens with refresh rotation, role-based access control
- **Multi-Platform Support**: Web (Next.js), Mobile (KMM), PHP Web Application
- **Real-time Data Sync**: Cross-platform synchronization with offline-first architecture
- **AI Services Integration**: Comprehensive AI-powered features and services
- **Analytics Dashboard**: Real-time analytics and reporting
- **Payment Processing**: Integrated payment gateway support
- **API Key Management**: Secure API key generation and management

### Technical Features

- **Type-Safe Development**: Full TypeScript implementation across all platforms
- **Modern UI/UX**: Shadcn/ui components with Tailwind CSS
- **Performance Optimized**: Redis caching, rate limiting, and optimization techniques
- **Comprehensive Error Handling**: Structured logging and graceful error recovery
- **Security First**: Input validation, XSS protection, CSRF protection
- **Scalable Architecture**: Microservices-inspired design with Docker support

## 🛠️ Tech Stack

### Backend

- **Framework**: NestJS with TypeScript strict mode
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Argon2 hashing
- **Caching**: Redis
- **Documentation**: Swagger/OpenAPI 3.0

### Frontend

- **Framework**: Next.js 15.5.2 with App Router
- **UI Library**: Shadcn/ui components
- **Styling**: Tailwind CSS v4.1.14
- **Language**: TypeScript

### PHP Web Application

- **Version**: PHP 8.4.5
- **Architecture**: MVC pattern
- **Template Engine**: Twig
- **Database**: JSON data sources

### Mobile Application

- **Framework**: Kotlin Multiplatform Mobile (KMM)
- **UI**: Jetpack Compose (Android)
- **Networking**: Ktor HTTP client
- **Local Storage**: SQLDelight

### DevOps & Tools

- **Containerization**: Docker & Docker Compose
- **Version Control**: Git
- **Package Management**: npm, Composer, Gradle
- **Code Quality**: ESLint, PHPStan, PHPUnit

## 📁 Project Structure

```
bangkeut-ai-pro/
├── backend/                    # NestJS API Server
│   ├── src/
│   │   ├── modules/           # Feature modules
│   │   │   ├── auth/          # Authentication & JWT
│   │   │   ├── users/         # User management
│   │   │   ├── services/      # AI services
│   │   │   ├── packages/      # Service packages
│   │   │   ├── orders/        # Order management
│   │   │   ├── payments/      # Payment processing
│   │   │   ├── analytics/     # Analytics & reporting
│   │   │   └── sync/          # Cross-platform sync
│   │   ├── common/            # Shared utilities
│   │   └── main.ts
│   ├── prisma/                # Database schema & migrations
│   └── package.json
├── frontend/                   # Next.js Web Application
│   ├── src/
│   │   ├── app/               # Next.js app router
│   │   │   ├── (auth)/        # Authentication pages
│   │   │   ├── dashboard/     # Protected dashboard
│   │   │   ├── api/           # API routes
│   │   │   └── services/      # Service pages
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Custom React hooks
│   │   └── lib/               # Utilities & configurations
│   └── package.json
├── php-web/                    # PHP MVC Web Application
│   ├── app/
│   │   ├── Controllers/       # MVC Controllers
│   │   ├── Models/           # Data models
│   │   └── config/           # Configuration
│   ├── public/               # Web root
│   └── composer.json
├── mobiles/                    # Kotlin Multiplatform Mobile
│   ├── shared/               # Shared KMM code
│   │   ├── src/
│   │   │   ├── commonMain/   # Platform-agnostic code
│   │   │   ├── androidMain/  # Android-specific
│   │   │   └── iosMain/      # iOS-specific
│   └── androidApp/           # Android application
├── specs/                     # Project specifications
│   └── 001-ai-pro-fullstack-app/
│       ├── plan.md           # Implementation plan
│       ├── spec.md           # Requirements
│       ├── data-model.md     # Data architecture
│       ├── contracts/        # API contracts
│       └── tasks.md          # Task breakdown
└── project-document-guide.md  # Comprehensive project guide
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (>= 18.0.0) - for frontend and backend
- **PHP** (>= 8.4.5) - for PHP web application
- **PostgreSQL** (>= 15) - database
- **Redis** (>= 7) - caching and sessions
- **Android Studio** - for mobile development
- **Docker & Docker Compose** - for containerized deployment
- **Git** - version control

## 🚀 Installation

### Quick Start with Docker

1. **Clone the repository**

   ```bash
   git clone https://github.com/sisovin/bangkeut-ai-pro.git
   cd bangkeut-ai-pro
   ```

2. **Start all services**

   ```bash
   cd backend
   docker-compose up -d
   ```

3. **Run database migrations**

   ```bash
   docker-compose exec backend npx prisma migrate deploy
   ```

4. **Seed initial data** (optional)

   ```bash
   docker-compose exec backend npx prisma db seed
   ```

### Manual Installation

#### Backend Setup

```bash
cd backend
npm install
cp .env.example .env  # Configure environment variables
npx prisma migrate dev
npm run start:dev
```

#### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env  # Configure environment variables
npm run dev
```

#### PHP Web Setup

```bash
cd php-web
composer install
# Configure web server (Apache/Nginx) to serve from public/
```

#### Mobile Setup

```bash
cd mobiles/androidApp
# Open in Android Studio and build
```

## 💻 Usage

### Development Mode

1. **Start Backend**: `cd backend && npm run start:dev`
2. **Start Frontend**: `cd frontend && npm run dev`
3. **Start PHP Web**: Configure your web server
4. **Mobile**: Open in Android Studio and run

### Production Mode

```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
npm run start

# PHP Web - deploy to web server
```

### Access Points

- **Frontend**: <http://localhost:3000>
- **Backend API**: <http://localhost:3001>
- **API Documentation**: <http://localhost:3001/api>
- **PHP Web**: Configured web server path

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | User login |
| POST | `/auth/register` | User registration |
| POST | `/auth/refresh` | Refresh JWT tokens |
| GET | `/auth/me` | Get current user profile |

### Core Endpoints

- **Users**: `/users` - User management
- **Services**: `/services` - AI services
- **Packages**: `/packages` - Service packages
- **Orders**: `/orders` - Order management
- **Payments**: `/payments` - Payment processing
- **Analytics**: `/analytics` - Analytics dashboard
- **Sync**: `/sync` - Cross-platform synchronization

### API Key Management

- `GET /api-keys` - List user API keys
- `POST /api-keys` - Generate new API key
- `DELETE /api-keys/:id` - Revoke API key

## 🔧 Development

### Code Quality

```bash
# Backend
npm run lint
npm run test
npm run test:cov

# Frontend
npm run lint
npm run test

# PHP
vendor/bin/phpstan analyse
vendor/bin/phpunit
```

### Database Management

```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev

# View database
npx prisma studio
```

### Environment Variables

Create `.env` files in each service directory with:

```env
# Backend
DATABASE_URL="postgresql://user:password@localhost:5432/bangkeut_ai_pro"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-super-secret-jwt-key"
JWT_REFRESH_SECRET="your-refresh-secret"

# Frontend
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_APP_ENV="development"
```

## 🚀 Deployment

### Docker Deployment

```bash
cd backend
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

1. **Configure production environment variables**
2. **Build applications**

   ```bash
   # Backend
   npm run build

   # Frontend
   npm run build
   ```

3. **Set up web servers** (Nginx/Apache)
4. **Configure SSL certificates**
5. **Set up monitoring and logging**

### Production Checklist

- [ ] Environment variables configured
- [ ] SSL certificates installed
- [ ] Database backups configured
- [ ] Monitoring and alerting set up
- [ ] Rate limiting configured
- [ ] Security headers enabled

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript strict mode
- Use conventional commit messages
- Write tests for new features
- Update documentation
- Ensure code quality checks pass

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:

- Create an issue on GitHub
- Check the [project documentation](project-document-guide.md)
- Review the [specifications](specs/) directory

## 🙏 Acknowledgments

- NestJS community
- Next.js team
- Kotlin Multiplatform Mobile contributors
- All open-source contributors

---

**Built with ❤️ for AI-powered applications**
