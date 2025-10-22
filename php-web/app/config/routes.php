<?php

/**
 * Routes Configuration
 * Maps URLs to controller actions
 */

return [
    // Home page
    '/php-web/' => ['HomeController', 'index'],

// Authentication routes
'/php-web/login' => ['WebAuthController', 'login'],
'/php-web/register' => ['WebAuthController', 'register'],
'/php-web/logout' => ['WebAuthController', 'logout'],
'/php-web/forgot-password' => ['WebAuthController', 'forgotPassword'],    // Service routes
    '/php-web/services' => ['ServiceController', 'index'],
    '/php-web/services/{slug}' => ['ServiceController', 'show'],

    // Blog routes
    '/php-web/blog' => ['ContentController', 'blogIndex'],
    '/php-web/blog/search' => ['ContentController', 'blogSearch'],
    '/php-web/blog/{slug}' => ['ContentController', 'blogShow'],

    // Static pages
    '/php-web/about' => ['ContentController', 'page'],
    '/php-web/contact' => ['ContentController', 'page'],
    '/php-web/privacy' => ['ContentController', 'page'],
    '/php-web/terms' => ['ContentController', 'page'],
    '/php-web/careers' => ['ContentController', 'page'],
    '/php-web/support' => ['ContentController', 'page'],

    // Dashboard (protected)
    '/php-web/dashboard' => ['DashboardController', 'index'],

    // API routes
    '/php-web/api/services' => ['ServiceController', 'apiIndex'],
    '/php-web/api/services/{id}' => ['ServiceController', 'apiShow'],
    '/php-web/api/services/categories' => ['ServiceController', 'apiCategories'],
    '/php-web/api/services/popular' => ['ServiceController', 'apiPopular'],
    '/php-web/api/services/search' => ['ServiceController', 'apiSearch'],

    '/php-web/api/blog/posts' => ['ContentController', 'apiBlogIndex'],
    '/php-web/api/blog/posts/{slug}' => ['ContentController', 'apiBlogShow'],
    '/php-web/api/blog/search' => ['ContentController', 'apiBlogSearch'],
    '/php-web/api/blog/categories' => ['ContentController', 'apiBlogCategories'],

    // Sync API routes
    '/php-web/api/sync' => ['SyncController', 'getSyncData'], // GET
    '/php-web/api/sync/upload' => ['SyncController', 'syncFromClient'], // POST
    '/php-web/api/sync/bidirectional' => ['SyncController', 'bidirectionalSync'], // POST

    // Admin routes (protected)
    '/php-web/admin' => ['AdminController', 'index'],
    '/php-web/admin/services' => ['AdminController', 'services'],
    '/admin/content' => ['AdminController', 'content'],
    '/admin/analytics' => ['AdminController', 'analytics'],
];