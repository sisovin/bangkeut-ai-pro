package com.bangkeut.aipro.navigation

import androidx.compose.runtime.Composable
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import com.bangkeut.aipro.presentation.ui.screens.HomeScreen
import com.bangkeut.aipro.presentation.ui.screens.ServicesScreen
import com.bangkeut.aipro.presentation.ui.screens.PricingScreen
import com.bangkeut.aipro.presentation.ui.screens.AboutScreen
import com.bangkeut.aipro.presentation.ui.screens.ContactScreen
import com.bangkeut.aipro.presentation.ui.screens.LoginScreen
import com.bangkeut.aipro.presentation.ui.screens.SignupScreen
import com.bangkeut.aipro.presentation.viewmodel.ThemeViewModel

@Composable
fun NavGraph(navController: NavHostController, themeViewModel: ThemeViewModel) {
    NavHost(
        navController = navController,
        startDestination = "home"
    ) {
        composable("home") {
            HomeScreen(navController, themeViewModel)
        }
        composable("services") {
            ServicesScreen(navController, themeViewModel)
        }
        composable("pricing") {
            PricingScreen(navController, themeViewModel)
        }
        composable("about") {
            AboutScreen(navController, themeViewModel)
        }
        composable("contact") {
            ContactScreen(navController, themeViewModel)
        }
        composable("login") {
            LoginScreen(navController, themeViewModel)
        }
        composable("signup") {
            SignupScreen(navController, themeViewModel)
        }
    }
}