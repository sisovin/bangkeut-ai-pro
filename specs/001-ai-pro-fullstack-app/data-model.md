# Data Model: AI Pro Fullstack App

**Date**: 2025-10-19
**Feature**: specs/001-ai-pro-fullstack-app/spec.md

## Entities

### User

**Description**: Represents authenticated users with role-based access
**Fields**:

- id: String (UUID, primary key, default: uuid())
- email: String (unique)
- password: String
- firstName: String (optional)
- lastName: String (optional)
- avatar: String (optional)
- role: UserRole (default: USER)
- isActive: Boolean (default: true)
- isVerified: Boolean (default: false)
- lastLogin: DateTime (optional)
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Has many RefreshToken
- Has many Order
- Has many Payment
- Has many UserService
- Has many ApiKey
**Validation**:
- Email uniqueness
- Role enum constraints
- Active status default

### RefreshToken

**Description**: JWT refresh tokens for authentication
**Fields**:

- id: String (UUID, primary key, default: uuid())
- token: String (unique)
- userId: String
- expiresAt: DateTime
- createdAt: DateTime (default: now())
**Relationships**:
- Belongs to User (cascade delete)
**Validation**:
- Token uniqueness
- Expiration date validation
- User existence

### Service

**Description**: AI-powered services offered by the platform
**Fields**:

- id: String (UUID, primary key, default: uuid())
- name: String
- description: String
- slug: String (unique)
- category: ServiceCategory
- isActive: Boolean (default: true)
- features: Json
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Has many Package
- Has many UserService
**Validation**:
- Slug uniqueness
- Category enum constraints
- Active status default

### Package

**Description**: Service packages with pricing and features
**Fields**:

- id: String (UUID, primary key, default: uuid())
- name: String
- description: String
- price: Decimal
- originalPrice: Decimal (optional)
- duration: Int (in days)
- credits: Int (optional)
- features: Json
- isPopular: Boolean (default: false)
- isActive: Boolean (default: true)
- serviceId: String
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Belongs to Service (cascade delete)
- Has many Order
**Validation**:
- Price decimal format
- Duration positive integer
- Service existence

### Order

**Description**: User orders for service packages
**Fields**:

- id: String (UUID, primary key, default: uuid())
- userId: String
- packageId: String
- status: OrderStatus (default: PENDING)
- amount: Decimal
- currency: String (default: "USD")
- metadata: Json (optional)
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Belongs to User
- Belongs to Package
- Has one Payment (optional)
**Validation**:
- Amount decimal format
- Status enum constraints
- User and package existence

### Payment

**Description**: Payment records for orders
**Fields**:

- id: String (UUID, primary key, default: uuid())
- orderId: String (unique)
- userId: String
- amount: Decimal
- currency: String (default: "USD")
- status: PaymentStatus (default: PENDING)
- method: PaymentMethod
- stripePaymentIntentId: String (optional)
- metadata: Json (optional)
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Belongs to Order
- Belongs to User
**Validation**:
- Order uniqueness
- Amount decimal format
- Status and method enum constraints

### UserService

**Description**: User subscriptions to services
**Fields**:

- id: String (UUID, primary key, default: uuid())
- userId: String
- serviceId: String
- packageId: String (optional)
- expiresAt: DateTime
- credits: Int (optional)
- isActive: Boolean (default: true)
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Belongs to User
- Belongs to Service
- Belongs to Package (optional)
**Validation**:
- Unique user-service combination
- Expiration date validation
- Credits non-negative

### ApiKey

**Description**: API keys for user access
**Fields**:

- id: String (UUID, primary key, default: uuid())
- userId: String
- name: String
- key: String (unique)
- prefix: String
- lastUsed: DateTime (optional)
- isActive: Boolean (default: true)
- createdAt: DateTime (default: now())
- updatedAt: DateTime (updatedAt)
**Relationships**:
- Belongs to User
**Validation**:
- Key uniqueness
- Prefix format
- User existence

## Enums

### UserRole

- USER
- ADMIN
- MODERATOR

### ServiceCategory

- CHAT
- VOICE
- VIDEO
- LABS

### OrderStatus

- PENDING
- COMPLETED
- CANCELLED
- FAILED

### PaymentStatus

- PENDING
- SUCCEEDED
- FAILED
- REFUNDED

### PaymentMethod

- STRIPE
- PAYPAL
- CRYPTO

## State Transitions

### User States

- Unverified: isVerified = false
- Active: isActive = true, isVerified = true
- Inactive: isActive = false
- Suspended: Additional flag needed

### Order States

- PENDING: Initial state
- COMPLETED: Payment successful
- CANCELLED: User cancelled
- FAILED: Payment failed

### Payment States

- PENDING: Payment initiated
- SUCCEEDED: Payment completed
- FAILED: Payment failed
- REFUNDED: Payment refunded

### UserService States

- Active: isActive = true, not expired
- Expired: expiresAt < now()
- Inactive: isActive = false
