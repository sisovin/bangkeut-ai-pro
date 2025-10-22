package com.bangkeut.aipro.presentation.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.bangkeut.aipro.presentation.ui.components.*
import com.bangkeut.aipro.presentation.viewmodel.HomeViewModel
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel
import org.koin.compose.koinInject

@Composable
fun HomeScreen(navController: NavController, themeViewModel: ThemeViewModel) {
    val homeViewModel: HomeViewModel = koinInject()
    val services by homeViewModel.services.collectAsState()
    val isLoading by homeViewModel.isLoading.collectAsState()
    val error by homeViewModel.error.collectAsState()

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Header
        item {
            Header(navController, themeViewModel)
        }

        // Hero Section
        item {
            Spacer(modifier = Modifier.height(16.dp))
            HeroSection()
        }

        // Services Section
        item {
            Spacer(modifier = Modifier.height(16.dp))
            if (isLoading) {
                CircularProgressIndicator()
            } else if (error != null) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("Error: $error")
                    Button(onClick = { homeViewModel.retry() }) {
                        Text("Retry")
                    }
                }
            } else {
                // Use regular Column instead of LazyVerticalGrid to avoid nesting
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(24.dp)
                ) {
                    Text(
                        text = "Our Services",
                        style = MaterialTheme.typography.headlineMedium,
                        modifier = Modifier.padding(bottom = 16.dp)
                    )

                    services.forEach { service ->
                        ServiceCard(service = service)
                        Spacer(modifier = Modifier.height(16.dp))
                    }
                }
            }
        }

        // Why Choose Section
        item {
            Spacer(modifier = Modifier.height(16.dp))
            WhyChooseSection()
        }

        // Pricing Section
        item {
            Spacer(modifier = Modifier.height(16.dp))
            PricingSection()
        }

        // Footer
        item {
            Spacer(modifier = Modifier.height(16.dp))
            Footer()
        }

        // Navigation Button
        item {
            Spacer(modifier = Modifier.height(16.dp))
            Button(onClick = { navController.navigate("services") }) {
                Text("View Services")
            }
            Spacer(modifier = Modifier.height(16.dp))
        }
    }
}