<!--
Sync Impact Report:
- Version change: N/A → 1.0.0
- List of modified principles: All principles added (initial creation)
- Added sections: Core Principles (7), Technology Stack Requirements, Development Workflow, Governance
- Removed sections: None
- Templates requiring updates (✅ updated): .specify/templates/plan-template.md (Constitution Check section), .specify/templates/spec-template.md (added Constitution Compliance), .specify/templates/tasks-template.md (added Constitution Compliance Tasks), .specify/templates/checklist-template.md (added Constitution Compliance), .specify/templates/agent-file-template.md (added Constitution Principles)
- Follow-up TODOs: None; no placeholders deferred.
-->
# Bangkeut AI Pro Constitution

## Core Principles

### I. Secure Authentication and Authorization

All applications must implement Argon2 password hashing, JWT authentication with refresh token rotation, and role-based authorization (USER, ADMIN, MODERATOR). Session management must be handled securely using Redis. CORS must be configured appropriately for cross-platform access.

Rationale: To ensure user data protection, prevent unauthorized access, and maintain security across backend, frontend, PHP web, and mobile platforms.

### II. Type-Safe Backend Development

Backend must use NestJS with TypeScript strict mode for full type safety. Input validation, transformation, and comprehensive error handling are mandatory. Swagger API documentation is required.

Rationale: To prevent runtime errors, improve code reliability, and facilitate API integration and maintenance.

### III. Modern Frontend UI/UX

Frontend must use Next.js with Shadcn/ui components and Tailwind CSS for responsive, accessible UI. Theme toggle, error boundaries, and SEO-friendly features are required.

Rationale: To provide a seamless, modern user experience with accessibility and responsiveness across devices.

### IV. Cross-Platform Mobile Development

Mobile app must use Kotlin Multiplatform Mobile (KMM) with Jetpack Compose UI, Ktor HTTP Client, SQLDelight for local caching, and support offline-first architecture. Secure encrypted storage and role-based access control are mandatory.

Rationale: To enable efficient cross-platform development, offline capabilities, and consistent user experience on Android.

### V. PHP Web Standards

PHP web must follow MVC architecture, utilize PHP 8.4.5 features (type declarations, match expressions, arrow functions), JSON data sources, RESTful API with AJAX, and include security measures like input sanitization and output escaping. Dark mode persistence and proper error handling are required.

Rationale: To ensure maintainable, secure, and performant PHP applications with modern language features.

### VI. Comprehensive Error Handling and Documentation

All modules must have comprehensive error handling, proper 404 pages, and structured logging. Backend must provide Swagger documentation; all code must be well-documented.

Rationale: To improve application reliability, debugging, and developer collaboration.

### VII. Performance and Scalability

Implement rate limiting, server-side filtering for large datasets, Redis for caching, and offline-first architecture where applicable. Ensure microservices-inspired architecture for scalability.

Rationale: To handle increasing user loads, optimize performance, and support seamless data handling across platforms.

## Technology Stack Requirements

All components must adhere to the specified technology stacks:

- Backend: NestJS, TypeScript, Prisma ORM, PostgreSQL, Redis, Argon2, JWT
- Frontend: Next.js, Shadcn/ui, Tailwind CSS, TypeScript
- PHP Web: PHP 8.4.5, MVC, JSON
- Mobile: Kotlin Multiplatform Mobile, Jetpack Compose, Ktor, SQLDelight

Deviations require explicit justification and approval.

## Development Workflow

Follow the setup and installation instructions for each module. Use version control with feature branches and pull requests. Ensure all features pass testing and comply with principles before merging. Deployment must follow specified guidelines for each platform.

## Governance

This constitution supersedes all other project practices. Amendments require documentation, team consensus, and a migration plan. Compliance reviews are mandatory for all pull requests and releases. Versioning follows semantic rules: MAJOR for breaking changes, MINOR for additions, PATCH for clarifications.

**Version**: 1.0.0 | **Ratified**: 2025-10-19 | **Last Amended**: 2025-10-19
