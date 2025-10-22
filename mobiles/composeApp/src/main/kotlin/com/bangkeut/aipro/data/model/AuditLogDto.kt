package com.bangkeut.aipro.data.model

data class AuditLogDto(
    val id: String,
    val userId: String? = null,
    val action: String,
    val resource: String,
    val resourceId: String? = null,
    val details: String? = null,
    val ipAddress: String? = null,
    val userAgent: String? = null,
    val timestamp: String
)