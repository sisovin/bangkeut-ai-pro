package com.bangkeut.aipro.data.model

data class ApiKeyDto(
    val id: String,
    val userId: String,
    val name: String,
    val key: String,
    val prefix: String,
    val lastUsed: String? = null,
    val isActive: Boolean = true,
    val createdAt: String,
    val updatedAt: String
)