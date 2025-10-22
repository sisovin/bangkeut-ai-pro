package com.bangkeut.aipro.presentation.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.bangkeut.aipro.domain.model.Service
import com.bangkeut.aipro.domain.model.ServiceCategory
import com.bangkeut.aipro.domain.usecase.GetServicesUseCase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class HomeViewModel() : ViewModel() {

    private val _services = MutableStateFlow<List<Service>>(emptyList())
    val services: StateFlow<List<Service>> = _services.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading.asStateFlow()

    private val _error = MutableStateFlow<String?>(null)
    val error: StateFlow<String?> = _error.asStateFlow()

    init {
        loadServices()
    }

    private fun loadServices() {
        viewModelScope.launch {
            _isLoading.value = true
            _error.value = null
            try {
                // Mock data for now
                val mockServices = listOf(
                    Service(
                        id = "1",
                        name = "ChatGPT",
                        description = "AI Chat Assistant",
                        slug = "chatgpt",
                        category = ServiceCategory.CHAT,
                        isActive = true,
                        features = mapOf("conversational_ai" to true, "code_generation" to true),
                        createdAt = "2024-01-01T00:00:00Z",
                        updatedAt = "2024-01-01T00:00:00Z"
                    ),
                    Service(
                        id = "2",
                        name = "DALL-E",
                        description = "AI Image Generator",
                        slug = "dall-e",
                        category = ServiceCategory.LABS,
                        isActive = true,
                        features = mapOf("text_to_image" to true, "high_quality" to true),
                        createdAt = "2024-01-01T00:00:00Z",
                        updatedAt = "2024-01-01T00:00:00Z"
                    ),
                    Service(
                        id = "3",
                        name = "GitHub Copilot",
                        description = "AI Code Assistant",
                        slug = "github-copilot",
                        category = ServiceCategory.LABS,
                        isActive = true,
                        features = mapOf("code_completion" to true, "code_suggestions" to true),
                        createdAt = "2024-01-01T00:00:00Z",
                        updatedAt = "2024-01-01T00:00:00Z"
                    )
                )
                _services.value = mockServices
            } catch (e: Exception) {
                _error.value = e.message ?: "Unknown error occurred"
            } finally {
                _isLoading.value = false
            }
        }
    }

    fun retry() {
        loadServices()
    }
}