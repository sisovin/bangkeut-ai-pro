package com.bangkeut.aipro.data.model

import java.math.BigDecimal

data class PackageDto(
    val id: String,
    val name: String,
    val description: String,
    val price: BigDecimal,
    val originalPrice: BigDecimal? = null,
    val duration: Int,
    val credits: Int? = null,
    val features: Map<String, Any>, // Json in Prisma becomes Map in Kotlin
    val isPopular: Boolean = false,
    val isActive: Boolean = true,
    val serviceId: String,
    val createdAt: String,
    val updatedAt: String
)