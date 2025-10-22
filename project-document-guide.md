# PROJECT DOCUMENT GUIDE: BANGKEUT AI PRO

## Introduction

Bangkeut AI Pro is a comprehensive full-stack application designed to provide AI-powered services across multiple platforms. This project integrates a robust backend API, a modern web frontend, a PHP-based web application, and a mobile app using Kotlin Multiplatform Mobile (KMM). The goal is to deliver a seamless user experience with advanced features like authentication, role-based access, and offline capabilities.

## Project Overview

- **Backend**: Built with NestJS and TypeScript for type-safe API development.
- **Frontend**: Next.js application with Shadcn/ui and Tailwind CSS for responsive UI.
- **PHP Web**: Advanced PHP application with MVC architecture.
- **Mobile**: Kotlin Multiplatform Mobile app for Android.

Key features include secure authentication, real-time data handling, and cross-platform compatibility.

## Constitution Principles

### CT001 - Secure Authentication and Authorization

**Principle**: Implement Argon2 password hashing, JWT tokens with refresh rotation, and role-based access control (USER, ADMIN, MODERATOR, SUPER_ADMIN).

**Implementation Status**: ✅ **COMPLIANT**

- Argon2 password hashing implemented in auth service
- JWT authentication with refresh tokens
- Role-based authorization with guards and decorators
- Secure password policies and account lockout
- Audit logging for authentication events

### CT002 - Type-Safe Backend Development

**Principle**: Use NestJS with TypeScript strict mode for complete type safety and robust API development.

**Implementation Status**: ✅ **COMPLIANT**

- NestJS framework with TypeScript strict mode enabled
- Comprehensive type definitions across all modules
- Prisma ORM with generated types
- Class-validator and class-transformer for runtime validation
- Swagger/OpenAPI documentation with type safety

### CT003 - Modern Frontend UI/UX

**Principle**: Next.js with Shadcn/ui components and Tailwind CSS for responsive, accessible, and modern user interfaces.

**Implementation Status**: ✅ **COMPLIANT**

- Next.js 15.5.2 with App Router
- Shadcn/ui component library for consistency
- Tailwind CSS v4.1.14 for responsive styling
- TypeScript for complete type safety
- Error boundaries and loading states
- Theme support (dark/light mode)
- Mobile-first responsive design

### CT004 - Cross-Platform Mobile Development

**Principle**: Kotlin Multiplatform Mobile (KMM) with Jetpack Compose and offline-first architecture.

**Implementation Status**: ✅ **COMPLIANT**

- KMM shared codebase for Android and iOS
- Jetpack Compose UI for modern Android interface
- SQLDelight for offline data persistence
- Ktor HTTP client with JWT authentication
- Offline-first sync capabilities
- Network monitoring and retry logic
- Cross-platform data synchronization

### CT005 - PHP Web Standards

**Principle**: MVC architecture with PHP 8.4.5 features, security measures, and server-side rendering.

**Implementation Status**: ✅ **COMPLIANT**

- MVC architecture with clean separation of concerns
- PHP 8.4.5 with modern features (type declarations, match expressions)
- Server-side rendering for SEO optimization
- Input sanitization and output escaping
- Session management and CSRF protection
- RESTful API integration with backend
- Custom error pages and logging

### CT006 - Comprehensive Error Handling

**Principle**: Implement error boundaries, structured logging, and graceful error recovery across all platforms.

**Implementation Status**: ✅ **COMPLIANT**

- Frontend: React Error Boundaries with fallback UI
- Backend: Global exception filters and structured logging
- Mobile: Try-catch blocks with retry mechanisms
- PHP: Custom error handling and logging
- Winston logging service with file rotation
- Health check endpoints for monitoring
- User-friendly error messages and recovery options

### CT007 - Performance and Scalability

**Principle**: Rate limiting, caching strategies, and optimization techniques for high-performance applications.

**Implementation Status**: ✅ **COMPLIANT**

- Redis caching for frequently accessed data
- Rate limiting middleware to prevent abuse
- Database query optimization and indexing
- Compression middleware for responses
- CDN-ready static asset optimization
- Horizontal scaling preparation with Docker
- Performance monitoring and metrics collection
- Bundle optimization and code splitting

**Implementation Status**: ✅ **COMPLIANT**

- Redis caching for frequently accessed data
- Rate limiting middleware to prevent abuse
- Database query optimization and indexing
- Compression middleware for responses
- CDN-ready static asset optimization
- Horizontal scaling preparation with Docker
- Performance monitoring and metrics collection
- Bundle optimization and code splitting

## Architecture

The project follows a microservices-inspired architecture with separate modules for backend, frontend, PHP web, and mobile. The backend serves as the central API, communicating with PostgreSQL via Prisma ORM and Redis for caching. The frontend and PHP web consume the API, while the mobile app uses Ktor for HTTP requests and SQLDelight for local storage.

## Technologies Used

- **Backend**:
  - NestJS with TypeScript strict mode
  - Prisma ORM with PostgreSQL
  - Argon2 for password hashing
  - JWT for authentication
  - Redis for session management
  - Swagger for API documentation

- **Frontend**:
  - Next.js 15.5.2
  - Shadcn/ui components
  - Tailwind CSS v4.1.14
  - TypeScript

- **PHP Web**:
  - PHP 8.4.5
  - MVC Architecture
  - JSON data sources
  - RESTful API

- **Mobile**:
  - Kotlin Multiplatform Mobile (KMM)
  - Jetpack Compose UI
  - Ktor HTTP Client
  - SQLDelight for caching

## Project Structure

```bash
bangkeut-ai-pro/
├── backend/                    # NestJS with TypeScript Strict Mode
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/           # Authentication & JWT
│   │   │   ├── users/          # User management
│   │   │   ├── services/       # AI services
│   │   │   ├── packages/       # Service packages
│   │   │   ├── orders/         # Order management
│   │   │   ├── payments/       # Payment processing
│   │   │   ├── user-services/  # User subscriptions
│   │   │   ├── api-keys/       # API key management
│   │   │   ├── analytics/      # Analytics & reporting
│   │   │   └── sync/           # Cross-platform sync
│   │   ├── common/             # Shared utilities
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   └── package.json
├── frontend/                   # Next.js 15.5.2 + Shadcn/ui + Tailwind CSS
│   ├── src/
│   │   ├── app/                # Next.js app router
│   │   │   ├── (auth)/         # Authentication pages
│   │   │   ├── (dashboard)/    # Protected dashboard
│   │   │   ├── api/            # API routes
│   │   │   └── ...             # Public pages
│   │   ├── components/
│   │   │   ├── ui/             # Shadcn/ui components
│   │   │   ├── auth/           # Auth components
│   │   │   ├── sync/           # Sync components
│   │   │   └── ...             # Feature components
│   │   ├── hooks/              # Custom React hooks
│   │   └── lib/                # Utilities & contexts
│   └── package.json
├── php-web/                    # PHP 8.4.5 MVC Application
│   ├── app/
│   │   ├── Controllers/        # MVC Controllers
│   │   ├── Models/            # Data models
│   │   └── config/            # Configuration
│   ├── public/                # Web root
│   └── composer.json
├── mobiles/                    # Kotlin Multiplatform Mobile (KMM)
│   ├── shared/                # Shared KMM code
│   │   ├── src/
│   │   │   ├── commonMain/    # Platform-agnostic code
│   │   │   │   ├── kotlin/com/bangkeut/
│   │   │   │   │   ├── auth/      # Auth services
│   │   │   │   │   ├── data/      # Data layer
│   │   │   │   │   ├── network/   # Network monitoring
│   │   │   │   │   └── sync/      # Sync management
│   │   │   ├── androidMain/   # Android-specific
│   │   │   └── iosMain/       # iOS-specific
│   └── androidApp/            # Android application
├── specs/                     # Project specifications
│   └── 001-ai-pro-fullstack-app/
│       ├── plan.md            # Implementation plan
│       ├── spec.md            # Requirements
│       ├── data-model.md      # Data architecture
│       ├── contracts/         # API contracts
│       ├── tasks.md           # Task breakdown
│       └── quickstart.md      # Setup guide
└── project-document-guide.md  # This file
```

## Backend Features

- NestJS with TypeScript strict mode for full type safety
- Prisma ORM with PostgreSQL for database management
- Argon2 password hashing for security
- JWT Authentication with refresh token rotation
- Role-based authorization (USER, ADMIN, MODERATOR, SUPER_ADMIN)
- Redis for session management and caching
- Rate limiting to prevent abuse
- CORS configured for Next.js, PHP frontends, and Android app
- Swagger API documentation with OpenAPI 3.0
- Comprehensive input validation and transformation
- Cross-platform data synchronization endpoints
- Real-time analytics with WebSocket support
- Automated reporting and alerting systems
- Comprehensive error handling and logging

## Frontend Features

- Built with Next.js 15.5.2 for server-side rendering and static generation
- Shadcn/ui for modern, accessible UI components
- Tailwind CSS v4.1.14 for responsive styling
- TypeScript for complete type safety
- Authentication context with JWT token management
- Real-time sync status indicators and controls
- Responsive design with mobile-first approach
- Error boundaries and fallback components
- Theme toggle for dark/light mode
- SEO-friendly with proper meta tags and accessibility
- Dashboard with analytics visualization
- Service browsing and package management UI

## PHP Web Features

- MVC Architecture for clean separation of concerns
- PHP 8.4.5 features: type declarations, match expressions, arrow functions
- JSON data sources for easy maintenance and updates
- Server-side filtering and search capabilities
- RESTful API integration with backend services
- Cross-platform sync endpoints
- Dark mode persistence using cookies
- Proper error handling with custom 404 pages
- Security measures: input sanitization and output escaping
- SEO-friendly server-rendered content
- Session management for user authentication

## Mobile Features

- Kotlin Multiplatform Mobile (KMM) for cross-platform development
- Jetpack Compose UI for modern Android interface
- Ktor HTTP Client with JWT authentication
- SQLDelight for local caching and offline support
- Argon2-compatible password security
- JWT token management with automatic refresh
- Role-based access control
- Offline-first architecture with sync capabilities
- Network connectivity monitoring
- Comprehensive error handling and retry logic
- Modern Android development practices
- Cross-platform data synchronization

## API Endpoints

### Authentication Endpoints

- `POST /auth/login` - User login with email/password
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh JWT tokens
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user profile

### User Management

- `GET /users` - List users (admin only)
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user profile
- `DELETE /users/:id` - Delete user (admin only)
- `PUT /users/:id/role` - Update user role (super admin only)

### Services Management

- `GET /services` - List all services
- `POST /services` - Create new service (admin only)
- `GET /services/:id` - Get service details
- `PUT /services/:id` - Update service (admin only)
- `DELETE /services/:id` - Delete service (admin only)

### Packages Management

- `GET /packages` - List all packages
- `POST /packages` - Create new package (admin only)
- `GET /packages/:id` - Get package details
- `PUT /packages/:id` - Update package (admin only)
- `DELETE /packages/:id` - Delete package (admin only)

### Orders Management

- `GET /orders` - List user orders
- `POST /orders` - Create new order
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/status` - Update order status (admin only)
- `DELETE /orders/:id` - Cancel order

### Payments

- `POST /payments/process` - Process payment
- `GET /payments/:id` - Get payment details
- `GET /payments/order/:orderId` - Get payments for order

### API Keys

- `GET /api-keys` - List user API keys
- `POST /api-keys` - Generate new API key
- `DELETE /api-keys/:id` - Revoke API key

### Analytics

- `GET /analytics/dashboard` - Get dashboard analytics
- `GET /analytics/users` - User analytics
- `GET /analytics/services` - Service usage analytics
- `GET /analytics/revenue` - Revenue analytics

### Cross-Platform Sync

- `GET /sync/data` - Get sync data for client
- `POST /sync/upload` - Upload client changes
- `POST /sync/bidirectional` - Perform bidirectional sync
- `GET /sync/status` - Get sync status

### User Services

- `GET /user-services` - List user's active services
- `POST /user-services/activate` - Activate service for user
- `DELETE /user-services/:id` - Deactivate service

## Database Schema

### Core Tables

- `User` - User accounts with roles and authentication
- `Service` - Available AI services and features
- `Package` - Service packages with pricing
- `Order` - User orders and transactions
- `Payment` - Payment records and processing
- `ApiKey` - API key management
- `Analytics` - Usage analytics and reporting
- `UserService` - User-service relationships
- `SyncLog` - Cross-platform synchronization logs

### Relationships

- User ↔ Order (one-to-many)
- User ↔ ApiKey (one-to-many)
- User ↔ UserService (one-to-many)
- Service ↔ Package (one-to-many)
- Package ↔ Order (one-to-one)
- Order ↔ Payment (one-to-one)

## Setup and Installation

### Prerequisites

- Node.js (for frontend)
- PHP 8.4.5 (for PHP web)
- PostgreSQL
- Redis
- Android Studio (for mobile)

### Backend Setup

1. Navigate to `backend/` directory
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run Prisma migrations: `npx prisma migrate dev`
5. Start the server: `npm run start:dev`

### Frontend Setup

1. Navigate to `frontend/` directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

### PHP Web Setup

1. Navigate to `php-web/` directory
2. Ensure PHP 8.4.5 is installed
3. Configure web server (Apache/Nginx)
4. Access via browser

### Mobile Setup

1. Navigate to `mobiles/androidApp/`
2. Open in Android Studio
3. Build and run on emulator/device

## Usage

- Access the frontend at `http://localhost:3000`
- Backend API at `http://localhost:3001`
- PHP web at configured server path
- Mobile app via Android Studio

## API Documentation

Access Swagger documentation at `http://localhost:3001/api` for backend APIs.

## Deployment

### Deployment Prerequisites

- Docker and Docker Compose
- PostgreSQL 15+
- Redis 7+
- Node.js 18+ (for local development)
- Nginx (for production)

### Environment Setup

1. Copy environment files:

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

2. Configure environment variables in `backend/.env`:
   - Set strong JWT secrets
   - Configure database connection
   - Set Redis URL
   - Configure external API keys

### Docker Deployment

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Start all services:

   ```bash
   docker-compose up -d
   ```

3. Run database migrations:

   ```bash
   docker-compose exec backend npx prisma migrate deploy
   ```

4. Seed initial data (if needed):

   ```bash
   docker-compose exec backend npx prisma db seed
   ```

### Manual Deployment

#### Backend

```bash
cd backend
npm install
npm run build
npm run start:prod
```

#### Frontend

```bash
cd frontend
npm install
npm run build
npm run start
```

#### PHP Web

```bash
cd php-web
composer install
# Configure Apache/Nginx to serve from public/
```

### Production Checklist

- [ ] Environment variables configured with production values
- [ ] SSL certificates installed
- [ ] Database backups configured
- [ ] Monitoring and alerting set up
- [ ] Rate limiting configured
- [ ] Security headers enabled
- [ ] Log rotation configured
- [ ] CDN configured for static assets

### Monitoring

- Health check endpoint: `GET /api/v1/health`
- Metrics endpoint: `GET /api/v1/health/metrics`
- Logs available in `backend/logs/` directory
- Database and Redis health monitored automatically

### Scaling

- Backend can be scaled horizontally with load balancer
- Redis cluster for high availability
- Database read replicas for read-heavy workloads
- CDN integration for global asset delivery

## Testing

### Backend Testing

- Run unit tests: `npm test`
- Run linting: `npm run lint`
- Test coverage: `npm run test:cov`

### Frontend Testing

- Run tests: `npm test`
- Build verification: `npm run build`

### PHP Testing

- Run PHPUnit tests: `vendor/bin/phpunit`
- Run PHPStan analysis: `vendor/bin/phpstan analyse`

### Mobile Testing

- Unit tests: `./gradlew test`
- Integration tests: `./gradlew connectedAndroidTest`

### End-to-End Testing

- Cross-platform sync testing across all platforms
- Authentication flow validation
- Payment processing verification
- API endpoint testing with Postman/Insomnia

## Performance Optimization

### Backend Optimizations

- Redis caching for frequently accessed data
- Database query optimization with indexes
- Rate limiting to prevent abuse
- Compression middleware for responses
- Connection pooling for database

### Frontend Optimizations

- Code splitting and lazy loading
- Image optimization and WebP format
- Service worker for caching
- Bundle analysis and tree shaking
- CDN integration for static assets

### Mobile Optimizations

- Offline-first architecture
- Efficient data synchronization
- Battery-conscious background tasks
- Memory management and leak prevention
- Optimized network requests

## Security Measures

### Authentication & Authorization

- Argon2 password hashing
- JWT tokens with expiration
- Role-based access control
- Secure password policies
- Account lockout after failed attempts

### Data Protection

- Input validation and sanitization
- SQL injection prevention with Prisma
- XSS protection with proper escaping
- CSRF protection on forms
- HTTPS enforcement

### API Security

- Rate limiting on all endpoints
- API key authentication for external access
- Request/response encryption
- Audit logging for sensitive operations
- CORS configuration for allowed origins

## Error Handling & Logging

### Error Boundaries

- Frontend error boundaries for React components
- Backend global error handlers
- Mobile crash reporting and recovery
- PHP custom error pages and logging

### Logging Strategy

- Structured logging with Winston (backend)
- Client-side error tracking
- Mobile logging with Timber
- PHP error logging to files
- Centralized log aggregation

### Monitoring & Alerting

- Health check endpoints
- Performance metrics collection
- User analytics and usage tracking
- Alert system for critical errors
- Real-time dashboard monitoring

## Deployment Configuration

### Environment Variables

- Database connection strings
- JWT secrets and keys
- Redis configuration
- Email service credentials
- Payment gateway keys
- API keys for external services

### Deployment Checklist

- Environment variables configured
- Database migrations applied
- SSL certificates installed
- CDN configured for assets
- Monitoring and logging set up
- Backup procedures established
- Security headers configured
- Performance optimizations applied

### Scaling Considerations

- Horizontal scaling with load balancers
- Database read replicas
- Redis cluster for caching
- CDN for global content delivery
- Microservices architecture preparation
- Container orchestration with Kubernetes
  