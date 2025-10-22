package com.bangkeut.aipro.data.api

import com.bangkeut.aipro.data.model.*
import retrofit2.Response
import retrofit2.http.*

interface ApiService {
    // Services
    @GET("services")
    suspend fun getServices(): Response<List<ServiceDto>>

    @GET("services/{id}")
    suspend fun getService(@Path("id") id: String): Response<ServiceDto>

    @POST("services")
    suspend fun createService(@Body service: ServiceDto): Response<ServiceDto>

    @PUT("services/{id}")
    suspend fun updateService(@Path("id") id: String, @Body service: ServiceDto): Response<ServiceDto>

    @DELETE("services/{id}")
    suspend fun deleteService(@Path("id") id: String): Response<Unit>

    // Packages
    @GET("packages")
    suspend fun getPackages(): Response<List<PackageDto>>

    @GET("packages/{id}")
    suspend fun getPackage(@Path("id") id: String): Response<PackageDto>

    @GET("services/{serviceId}/packages")
    suspend fun getPackagesByService(@Path("serviceId") serviceId: String): Response<List<PackageDto>>

    @POST("packages")
    suspend fun createPackage(@Body packageDto: PackageDto): Response<PackageDto>

    @PUT("packages/{id}")
    suspend fun updatePackage(@Path("id") id: String, @Body packageDto: PackageDto): Response<PackageDto>

    @DELETE("packages/{id}")
    suspend fun deletePackage(@Path("id") id: String): Response<Unit>

    // Orders
    @GET("orders")
    suspend fun getOrders(): Response<List<OrderDto>>

    @GET("orders/{id}")
    suspend fun getOrder(@Path("id") id: String): Response<OrderDto>

    @GET("users/{userId}/orders")
    suspend fun getOrdersByUser(@Path("userId") userId: String): Response<List<OrderDto>>

    @POST("orders")
    suspend fun createOrder(@Body order: OrderDto): Response<OrderDto>

    @PUT("orders/{id}")
    suspend fun updateOrder(@Path("id") id: String, @Body order: OrderDto): Response<OrderDto>

    @DELETE("orders/{id}")
    suspend fun deleteOrder(@Path("id") id: String): Response<Unit>

    // Payments
    @GET("payments")
    suspend fun getPayments(): Response<List<PaymentDto>>

    @GET("payments/{id}")
    suspend fun getPayment(@Path("id") id: String): Response<PaymentDto>

    @GET("orders/{orderId}/payment")
    suspend fun getPaymentByOrder(@Path("orderId") orderId: String): Response<PaymentDto>

    @POST("payments")
    suspend fun createPayment(@Body payment: PaymentDto): Response<PaymentDto>

    @PUT("payments/{id}")
    suspend fun updatePayment(@Path("id") id: String, @Body payment: PaymentDto): Response<PaymentDto>

    // User Services
    @GET("user-services")
    suspend fun getUserServices(): Response<List<UserServiceDto>>

    @GET("user-services/{id}")
    suspend fun getUserService(@Path("id") id: String): Response<UserServiceDto>

    @GET("users/{userId}/services")
    suspend fun getUserServicesByUser(@Path("userId") userId: String): Response<List<UserServiceDto>>

    @POST("user-services")
    suspend fun createUserService(@Body userService: UserServiceDto): Response<UserServiceDto>

    @PUT("user-services/{id}")
    suspend fun updateUserService(@Path("id") id: String, @Body userService: UserServiceDto): Response<UserServiceDto>

    @DELETE("user-services/{id}")
    suspend fun deleteUserService(@Path("id") id: String): Response<Unit>

    // API Keys
    @GET("api-keys")
    suspend fun getApiKeys(): Response<List<ApiKeyDto>>

    @GET("api-keys/{id}")
    suspend fun getApiKey(@Path("id") id: String): Response<ApiKeyDto>

    @GET("users/{userId}/api-keys")
    suspend fun getApiKeysByUser(@Path("userId") userId: String): Response<List<ApiKeyDto>>

    @POST("api-keys")
    suspend fun createApiKey(@Body apiKey: ApiKeyDto): Response<ApiKeyDto>

    @PUT("api-keys/{id}")
    suspend fun updateApiKey(@Path("id") id: String, @Body apiKey: ApiKeyDto): Response<ApiKeyDto>

    @DELETE("api-keys/{id}")
    suspend fun deleteApiKey(@Path("id") id: String): Response<Unit>

    // Analytics
    @GET("analytics")
    suspend fun getAnalytics(): Response<List<AnalyticsDto>>

    @GET("analytics/{id}")
    suspend fun getAnalyticsEntry(@Path("id") id: String): Response<AnalyticsDto>

    @GET("users/{userId}/analytics")
    suspend fun getAnalyticsByUser(@Path("userId") userId: String): Response<List<AnalyticsDto>>

    @POST("analytics")
    suspend fun createAnalyticsEntry(@Body analytics: AnalyticsDto): Response<AnalyticsDto>

    // Audit Logs
    @GET("audit-logs")
    suspend fun getAuditLogs(): Response<List<AuditLogDto>>

    @GET("audit-logs/{id}")
    suspend fun getAuditLog(@Path("id") id: String): Response<AuditLogDto>

    @GET("users/{userId}/audit-logs")
    suspend fun getAuditLogsByUser(@Path("userId") userId: String): Response<List<AuditLogDto>>

    @POST("audit-logs")
    suspend fun createAuditLog(@Body auditLog: AuditLogDto): Response<AuditLogDto>

    // Users
    @GET("users")
    suspend fun getUsers(): Response<List<UserDto>>

    @GET("users/{id}")
    suspend fun getUser(@Path("id") id: String): Response<UserDto>

    @POST("users")
    suspend fun createUser(@Body user: UserDto): Response<UserDto>

    @PUT("users/{id}")
    suspend fun updateUser(@Path("id") id: String, @Body user: UserDto): Response<UserDto>

    @DELETE("users/{id}")
    suspend fun deleteUser(@Path("id") id: String): Response<Unit>

    // Authentication
    @POST("auth/login")
    suspend fun login(@Body credentials: Map<String, String>): Response<Map<String, Any>>

    @POST("auth/register")
    suspend fun register(@Body userData: Map<String, String>): Response<Map<String, Any>>

    @POST("auth/refresh")
    suspend fun refreshToken(@Body refreshData: Map<String, String>): Response<Map<String, Any>>
}