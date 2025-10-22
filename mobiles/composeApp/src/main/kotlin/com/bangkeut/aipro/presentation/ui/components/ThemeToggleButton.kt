package com.bangkeut.aipro.presentation.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.bangkeut.aipro.presentation.viewmodel.ThemeMode
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel

@Composable
fun ThemeToggleButton(themeViewModel: ThemeViewModel) {
    val themeMode by themeViewModel.themeMode.collectAsState()

    Row(
        modifier = Modifier.padding(8.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        OutlinedButton(
            onClick = { themeViewModel.toggleTheme() },
            modifier = Modifier.height(36.dp)
        ) {
            Text(
                text = when (themeMode) {
                    ThemeMode.SYSTEM -> "🔄"
                    ThemeMode.LIGHT -> "☀️"
                    ThemeMode.DARK -> "🌙"
                },
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}