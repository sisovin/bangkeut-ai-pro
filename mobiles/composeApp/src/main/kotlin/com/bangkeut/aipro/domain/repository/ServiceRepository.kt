package com.bangkeut.aipro.domain.repository

import com.bangkeut.aipro.domain.model.Service
import kotlinx.coroutines.flow.Flow

interface ServiceRepository {
    fun getServices(): Flow<List<Service>>
}