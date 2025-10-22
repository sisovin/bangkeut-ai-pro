# Quickstart: AI Pro Fullstack App

**Date**: 2025-10-19
**Feature**: specs/001-ai-pro-fullstack-app/spec.md

## Prerequisites

- Node.js 18+ (for backend and frontend)
- PHP 8.4.5 (for PHP web)
- PostgreSQL 13+ (database)
- Redis 6+ (caching)
- Android Studio (for mobile development)
- Git

## Backend Setup

1. **Clone and navigate**:

   ```bash
   cd backend
   npm install
   ```

2. **Environment setup**:

   ```bash
   cp .env.example .env
   # Edit .env with database URL, JWT secrets, Redis URL
   ```

3. **Database setup**:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Start development server**:

   ```bash
   npm run start:dev
   ```

   Server runs on <http://localhost:3001>

## Frontend Setup

1. **Navigate and install**:

   ```bash
   cd frontend
   npm install
   ```

2. **Environment setup**:

   ```bash
   cp .env.example .env.local
   # Set NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```

3. **Start development server**:

   ```bash
   npm run dev
   ```

   App runs on <http://localhost:3000>

## PHP Web Setup

1. **Navigate and install**:

   ```bash
   cd php-web
   composer install
   ```

2. **Configuration**:

   ```bash
   cp config.example.php config.php
   # Configure database and API endpoints
   ```

3. **Web server setup**:
   - Configure Apache/Nginx to serve public/ directory
   - Ensure PHP 8.4.5 is available

## Mobile Setup

1. **Open in Android Studio**:
   - Open `mobiles/androidApp` directory
   - Let Gradle sync dependencies

2. **Configuration**:
   - Update API endpoints in shared module
   - Configure SQLDelight database

3. **Run on device/emulator**:
   - Select device and click Run

## Testing

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm test
```

### PHP

```bash
cd php-web
./vendor/bin/phpunit
```

### Mobile

Run tests through Android Studio

## API Documentation

Access Swagger UI at: <http://localhost:3001/api>

## Common Issues

- **Database connection**: Ensure PostgreSQL is running and credentials are correct
- **Redis connection**: Verify Redis server is accessible
- **CORS errors**: Check CORS configuration in backend
- **Mobile build**: Ensure JDK 11+ is installed

## Next Steps

1. Create admin user via API
2. Configure initial services
3. Set up content management
4. Deploy to staging environment
