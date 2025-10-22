package com.bangkeut.aipro

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.navigation.compose.rememberNavController
import org.koin.compose.koinInject
import org.koin.core.context.startKoin
import org.koin.core.context.GlobalContext
import org.koin.android.ext.koin.androidContext
import com.bangkeut.aipro.di.appModule
import com.bangkeut.aipro.presentation.ui.theme.BangkeutAIProTheme
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel
import com.bangkeut.aipro.navigation.NavGraph
import com.bangkeut.aipro.presentation.ui.components.MobileNavigationDrawer

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        try {
            // Initialize Koin only if not already started
            if (GlobalContext.getOrNull() == null) {
                startKoin {
                    androidContext(this@MainActivity)
                    modules(appModule)
                }
            }

            // enableEdgeToEdge() - temporarily disabled to test
            setContent {
                val themeViewModel: ThemeViewModel = koinInject()
                val themeMode by themeViewModel.themeMode.collectAsState()

                BangkeutAIProTheme(themeMode = themeMode, dynamicColor = false) {
                    Surface(
                        modifier = Modifier.fillMaxSize(),
                        color = MaterialTheme.colorScheme.background
                    ) {
                        val navController = rememberNavController()
                        MobileNavigationDrawer(navController = navController, themeViewModel = themeViewModel) {
                            NavGraph(navController = navController, themeViewModel = themeViewModel)
                        }
                    }
                }
            }
        } catch (e: Exception) {
            // Fallback UI in case of initialization errors
            setContent {
                androidx.compose.material3.Text("App Error: ${e.localizedMessage}")
            }
        }
    }
}