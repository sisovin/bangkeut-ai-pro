package com.bangkeut.aipro.data.model

import java.math.BigDecimal

enum class PaymentStatus {
    PENDING, SUCCEEDED, FAILED, REFUNDED
}

enum class PaymentMethod {
    STRIPE, PAYPAL, CRYPTO
}

data class PaymentDto(
    val id: String,
    val orderId: String,
    val userId: String,
    val amount: BigDecimal,
    val currency: String = "USD",
    val status: PaymentStatus = PaymentStatus.PENDING,
    val method: PaymentMethod,
    val stripePaymentIntentId: String? = null,
    val metadata: Map<String, Any>? = null, // Json in Prisma becomes Map in Kotlin
    val createdAt: String,
    val updatedAt: String
)