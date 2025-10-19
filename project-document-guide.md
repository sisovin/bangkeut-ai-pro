# PROJECT DOCUMENT GUIDE: BANGKEUT AI PRO

## Introduction

Bangkeut AI Pro is a comprehensive full-stack application designed to provide AI-powered services across multiple platforms. This project integrates a robust backend API, a modern web frontend, a PHP-based web application, and a mobile app using Kotlin Multiplatform Mobile (KMM). The goal is to deliver a seamless user experience with advanced features like authentication, role-based access, and offline capabilities.

## Project Overview

- **Backend**: Built with NestJS and TypeScript for type-safe API development.
- **Frontend**: Next.js application with Shadcn/ui and Tailwind CSS for responsive UI.
- **PHP Web**: Advanced PHP application with MVC architecture.
- **Mobile**: Kotlin Multiplatform Mobile app for Android.

Key features include secure authentication, real-time data handling, and cross-platform compatibility.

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

```
bangkeut-ai-pro/
├── backend/           # NestJS with TypeScript Strict Mode: Full type safety
│   ├── .gitignore
│   └── [Detailed backend structure - to be expanded]
├── frontend/          # Next.js 15.5.2 + Shadcn/ui + Tailwindcss v4.1.14
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.mjs
│   ├── next-env.d.ts
│   ├── next.config.ts
│   ├── package.json
│   ├── postcss.config.mjs
│   ├── README.md
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── public/
│   └── src/
│       ├── globals.css.md
│       ├── app/
│       │   ├── globals copy.css
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   ├── page.tsx
│       │   ├── providers.tsx
│       │   ├── about/
│       │   ├── api/
│       │   ├── api-docs/
│       │   ├── blog/
│       │   ├── careers/
│       │   ├── contact/
│       │   ├── cookie/
│       │   ├── labs/
│       │   ├── privacy/
│       │   ├── services/
│       │   ├── signin/
│       │   ├── signup/
│       │   ├── support/
│       │   ├── terms/
│       ├── components/
│       │   ├── about-section.tsx
│       │   ├── api-docs-section.tsx
│       │   ├── blog-post-card.tsx
│       │   ├── blog-sidebar.tsx
│       │   ├── contact-form.tsx
│       │   ├── contact-map.tsx
│       │   ├── error-boundary.tsx
│       │   ├── error-fallback.tsx
│       │   ├── footer.tsx
│       │   ├── header.tsx
│       │   ├── hero-section.tsx
│       │   ├── labs-section.tsx
│       │   ├── pricing-section.tsx
│       │   ├── responsive.tsx
│       │   ├── services-section.tsx
│       │   ├── skip-to-content.tsx
│       │   ├── support-section.tsx
│       │   ├── theme-toggle.tsx
│       │   └── ui/
│       ├── hooks/
│       │   └── use-mobile.ts
│       ├── lib/
│       │   ├── theme.ts
│       │   └── utils.ts
│       └── types/
│           └── globals.d.ts
├── php-web/          # Similar frontend - Advanced PHP 8.4.5 (CLI) Features
│   ├── .gitignore
│   └── [Detailed PHP web structure - to be expanded]
├── mobiles/          # Kotlin Multiplatform Mobile (KMM)
│   ├── androidApp/
│   │   ├── .gitignore
│   │   └── [Detailed mobile structure - to be expanded]
└── project-document-guide.md
```

## Backend Features

- NestJS with TypeScript strict mode for full type safety
- Prisma ORM with PostgreSQL for database management
- Argon2 password hashing for security
- JWT Authentication with refresh token rotation
- Role-based authorization (USER, ADMIN, SUPER_ADMIN)
- Redis for session management
- Rate limiting to prevent abuse
- CORS configured for Next.js, PHP frontends, and Android app
- Swagger API documentation
- Input validation and transformation
- Comprehensive error handling
- Session management for PHP integration

## Frontend Features

- Built with Next.js 15.5.2 for server-side rendering and static generation
- Shadcn/ui for modern, accessible UI components
- Tailwind CSS v4.1.14 for styling
- Responsive design with mobile-first approach
- TypeScript for type safety
- Error boundaries and fallback components
- Theme toggle for dark/light mode
- SEO-friendly with proper meta tags

## PHP Web Features

- MVC Architecture for separation of concerns
- PHP 8.4.5 features: type declarations, match expressions, arrow functions
- JSON data sources for easy maintenance
- Server-side filtering for performance
- RESTful API with AJAX endpoints
- Dark mode persistence using cookies
- Proper error handling with 404 pages
- Security measures: input sanitization and output escaping
- SEO-friendly server-rendered content

## Mobile Features

- Kotlin Multiplatform Mobile (KMM) for cross-platform development
- Jetpack Compose UI for modern Android interface
- Ktor HTTP Client with authentication
- SQLDelight for local caching and offline support
- Argon2-compatible security
- JWT token management
- Role-based access control
- Secure encrypted storage
- Offline-first architecture
- Comprehensive error handling
- Modern Android development practices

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

- Backend: Deploy to cloud platforms like Heroku, AWS, or Vercel
- Frontend: Deploy to Vercel or Netlify
- PHP Web: Deploy to shared hosting or cloud servers
- Mobile: Publish to Google Play Store

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes and test
4. Submit a pull request

## License

This project is licensed under the MIT License.
  