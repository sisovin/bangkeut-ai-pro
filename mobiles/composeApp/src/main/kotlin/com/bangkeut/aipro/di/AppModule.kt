package com.bangkeut.aipro.di

import com.bangkeut.aipro.data.api.ApiService
import com.bangkeut.aipro.data.repository.ServiceRepositoryImpl
import com.bangkeut.aipro.domain.repository.ServiceRepository
import com.bangkeut.aipro.domain.usecase.GetServicesUseCase
import com.bangkeut.aipro.presentation.viewmodel.HomeViewModel
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel
import okhttp3.OkHttpClient
import okhttp3.logging.HttpLoggingInterceptor
import org.koin.core.module.dsl.viewModel
import org.koin.dsl.module
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import java.util.concurrent.TimeUnit

val appModule = module {

    // Network
    single {
        val loggingInterceptor = HttpLoggingInterceptor().apply {
            level = HttpLoggingInterceptor.Level.BODY
        }

        OkHttpClient.Builder()
            .addInterceptor(loggingInterceptor)
            .connectTimeout(30, TimeUnit.SECONDS)
            .readTimeout(30, TimeUnit.SECONDS)
            .writeTimeout(30, TimeUnit.SECONDS)
            .build()
    }

    single {
        Retrofit.Builder()
            .baseUrl("http://localhost:3333/api/") // Replace with actual API URL
            .client(get())
            .addConverterFactory(GsonConverterFactory.create())
            .build()
    }

    single {
        get<Retrofit>().create(ApiService::class.java)
    }

    // Repository
    single<ServiceRepository> {
        ServiceRepositoryImpl(get())
    }

    // Use Cases
    factory {
        GetServicesUseCase(get())
    }

    // ViewModels
    viewModel {
        HomeViewModel()
    }
    viewModel {
        ThemeViewModel()
    }
}