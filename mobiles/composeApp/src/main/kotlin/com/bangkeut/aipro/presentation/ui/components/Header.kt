package com.bangkeut.aipro.presentation.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Settings
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.navigation.NavController
import com.bangkeut.aipro.navigation.Routes
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel

@Composable
fun Header(navController: NavController, themeViewModel: ThemeViewModel) {
    Surface(
        modifier = Modifier.fillMaxWidth(),
        shadowElevation = 4.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Logo
            Text(
                text = "BangkeutAIPro",
                style = MaterialTheme.typography.headlineSmall,
                color = MaterialTheme.colorScheme.primary
            )

            // Navigation items (simplified for mobile)
            Row(
                horizontalArrangement = Arrangement.spacedBy(16.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(onClick = { navController.navigate(Routes.SERVICES) }) {
                    Text(
                        text = "Services",
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
                TextButton(onClick = { navController.navigate(Routes.PRICING) }) {
                    Text(
                        text = "Pricing",
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
                TextButton(onClick = { navController.navigate(Routes.ABOUT) }) {
                    Text(
                        text = "About",
                        style = MaterialTheme.typography.bodyMedium
                    )
                }

                // Theme toggle
                ThemeToggleButton(themeViewModel)
            }
        }
    }
}