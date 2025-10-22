package com.bangkeut.aipro.data.model

import java.math.BigDecimal

enum class OrderStatus {
    PENDING, COMPLETED, CANCELLED, FAILED
}

data class OrderDto(
    val id: String,
    val userId: String,
    val packageId: String,
    val status: OrderStatus = OrderStatus.PENDING,
    val amount: BigDecimal,
    val currency: String = "USD",
    val metadata: Map<String, Any>? = null, // Json in Prisma becomes Map in Kotlin
    val createdAt: String,
    val updatedAt: String
)