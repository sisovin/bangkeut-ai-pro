package com.bangkeut.aipro.data.model

import java.math.BigDecimal

enum class AnalyticsEventType {
    API_CALL, USER_LOGIN, USER_REGISTER, ORDER_CREATED, PAYMENT_COMPLETED, SERVICE_USED, ERROR_OCCURRED, FEATURE_USED
}

enum class AnalyticsCategory {
    API_USAGE, USER_ACTIVITY, PERFORMANCE, ERRORS, BUSINESS
}

data class AnalyticsDto(
    val id: String,
    val eventType: AnalyticsEventType,
    val category: AnalyticsCategory,
    val userId: String? = null,
    val sessionId: String? = null,
    val resourceId: String? = null,
    val action: String,
    val metadata: Map<String, Any>? = null, // Json in Prisma becomes Map in Kotlin
    val value: BigDecimal? = null,
    val duration: Int? = null, // in milliseconds
    val ipAddress: String? = null,
    val userAgent: String? = null,
    val statusCode: Int? = null,
    val errorMessage: String? = null,
    val createdAt: String
)