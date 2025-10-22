package com.bangkeut.aipro.domain.usecase

import com.bangkeut.aipro.domain.model.Service
import com.bangkeut.aipro.domain.repository.ServiceRepository
import kotlinx.coroutines.flow.Flow

class GetServicesUseCase(
    private val repository: ServiceRepository
) {
    operator fun invoke(): Flow<List<Service>> {
        return repository.getServices()
    }
}