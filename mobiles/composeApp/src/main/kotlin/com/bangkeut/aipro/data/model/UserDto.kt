package com.bangkeut.aipro.data.model

enum class UserRole {
    USER, ADMIN, MODERATOR, SUPER_ADMIN
}

data class UserDto(
    val id: String,
    val email: String,
    val password: String? = null, // Usually not sent in responses
    val firstName: String? = null,
    val lastName: String? = null,
    val avatar: String? = null,
    val role: UserRole = UserRole.USER,
    val isActive: Boolean = true,
    val isVerified: Boolean = false,
    val lastLogin: String? = null,
    val createdAt: String,
    val updatedAt: String
)