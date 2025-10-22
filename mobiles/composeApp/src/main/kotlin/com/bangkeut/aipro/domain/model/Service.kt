package com.bangkeut.aipro.domain.model

enum class ServiceCategory {
    CHAT, VOICE, VIDEO, LABS
}

data class Service(
    val id: String,
    val name: String,
    val description: String,
    val slug: String,
    val category: ServiceCategory,
    val isActive: Boolean = true,
    val features: Map<String, Any>, // Json in Prisma becomes Map in Kotlin
    val createdAt: String,
    val updatedAt: String
)