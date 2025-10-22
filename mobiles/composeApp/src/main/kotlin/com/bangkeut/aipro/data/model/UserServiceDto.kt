package com.bangkeut.aipro.data.model

data class UserServiceDto(
    val id: String,
    val userId: String,
    val serviceId: String,
    val packageId: String? = null,
    val expiresAt: String,
    val credits: Int? = null,
    val isActive: Boolean = true,
    val createdAt: String,
    val updatedAt: String
)