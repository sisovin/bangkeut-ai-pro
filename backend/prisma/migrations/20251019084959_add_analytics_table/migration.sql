-- CreateEnum
CREATE TYPE "AnalyticsEventType" AS ENUM ('API_CALL', 'USER_LOGIN', 'USER_REGISTER', 'ORDER_CREATED', 'PAYMENT_COMPLETED', 'SERVICE_USED', 'ERROR_OCCURRED', 'FEATURE_USED');

-- CreateEnum
CREATE TYPE "AnalyticsCategory" AS ENUM ('API_USAGE', 'USER_ACTIVITY', 'PERFORMANCE', 'ERRORS', 'BUSINESS');

-- CreateTable
CREATE TABLE "analytics" (
    "id" UUID NOT NULL,
    "eventType" "AnalyticsEventType" NOT NULL,
    "category" "AnalyticsCategory" NOT NULL,
    "userId" UUID,
    "sessionId" TEXT,
    "resourceId" UUID,
    "action" TEXT NOT NULL,
    "metadata" JSONB,
    "value" DECIMAL(10,2),
    "duration" INTEGER,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "statusCode" INTEGER,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "analytics_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "analytics" ADD CONSTRAINT "analytics_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
