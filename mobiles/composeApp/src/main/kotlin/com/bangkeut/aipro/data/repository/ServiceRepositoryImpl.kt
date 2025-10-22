package com.bangkeut.aipro.data.repository

import com.bangkeut.aipro.data.api.ApiService
import com.bangkeut.aipro.domain.model.Service
import com.bangkeut.aipro.domain.repository.ServiceRepository
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flow

class ServiceRepositoryImpl(
    private val apiService: ApiService
) : ServiceRepository {

    override fun getServices(): Flow<List<Service>> = flow {
        try {
            val response = apiService.getServices()
            if (response.isSuccessful) {
                val services = response.body()?.map { it.toDomain() } ?: emptyList()
                emit(services)
            } else {
                // For demo purposes, emit mock data if API fails
                emit(getMockServices())
            }
        } catch (e: Exception) {
            // Emit mock data on error
            emit(getMockServices())
        }
    }

    private fun getMockServices(): List<Service> = listOf(
        Service(
            id = "chatgpt-plus",
            name = "ChatGPT Plus",
            description = "Advanced conversational AI with unlimited access to GPT-4 and image generation capabilities.",
            slug = "chatgpt-plus",
            category = com.bangkeut.aipro.domain.model.ServiceCategory.CHAT,
            isActive = true,
            features = mapOf(
                "gpt4_access" to true,
                "unlimited_conversations" to true,
                "image_generation" to true,
                "file_upload" to true,
                "web_browsing" to true
            ),
            createdAt = "2024-01-01T00:00:00Z",
            updatedAt = "2024-01-01T00:00:00Z"
        ),
        Service(
            id = "voice-ai",
            name = "Voice AI",
            description = "Generate realistic speech with our state-of-the-art text-to-speech technology.",
            slug = "voice-ai",
            category = com.bangkeut.aipro.domain.model.ServiceCategory.VOICE,
            isActive = true,
            features = mapOf(
                "natural_voices" to 100,
                "languages_supported" to 30,
                "real_time_processing" to true,
                "custom_voice_cloning" to true,
                "batch_processing" to true
            ),
            createdAt = "2024-01-01T00:00:00Z",
            updatedAt = "2024-01-01T00:00:00Z"
        ),
        Service(
            id = "video-ai",
            name = "VideoAI",
            description = "Create stunning videos from text prompts with our advanced video generation models.",
            slug = "video-ai",
            category = com.bangkeut.aipro.domain.model.ServiceCategory.VIDEO,
            isActive = true,
            features = mapOf(
                "text_to_video" to true,
                "4k_resolution" to true,
                "style_presets" to true,
                "background_removal" to true,
                "auto_captioning" to true
            ),
            createdAt = "2024-01-01T00:00:00Z",
            updatedAt = "2024-01-01T00:00:00Z"
        )
    )
}

private fun com.bangkeut.aipro.data.model.ServiceDto.toDomain(): Service {
    return Service(
        id = id,
        name = name,
        description = description,
        slug = slug,
        category = com.bangkeut.aipro.domain.model.ServiceCategory.valueOf(category.name),
        isActive = isActive,
        features = features,
        createdAt = createdAt,
        updatedAt = updatedAt
    )
}