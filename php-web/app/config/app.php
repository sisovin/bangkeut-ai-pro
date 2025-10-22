<?php

/**
 * Application Configuration
 * This file contains application-specific configuration
 */

return [
    'app' => [
        'name' => 'BangkeutAIPro PHP',
        'version' => '1.0.0',
        'description' => 'PHP web application for BangkeutAIPro',
        'base_url' => '',
    ],

    'routes' => [
        // Web routes
        'GET /' => ['HomeController', 'index'],
        'GET /services' => ['ServiceController', 'index'],
        'GET /services/{id}' => ['ServiceController', 'show'],
        'GET /about' => ['ContentController', 'about'],
        'GET /contact' => ['ContentController', 'contact'],
        'GET /blog' => ['ContentController', 'blog'],
        'GET /blog/{slug}' => ['ContentController', 'blogPost'],

        // Auth routes
        'GET /login' => ['AuthController', 'showLogin'],
        'POST /login' => ['AuthController', 'login'],
        'GET /signup' => ['AuthController', 'showSignup'],
        'POST /signup' => ['AuthController', 'signup'],
        'POST /logout' => ['AuthController', 'logout'],

        // API routes (for AJAX requests)
        'POST /api/auth/login' => ['AuthController', 'login'],
        'POST /api/auth/signup' => ['AuthController', 'signup'],
        'POST /api/auth/refresh' => ['AuthController', 'refresh'],
        'GET /api/services' => ['ServiceController', 'apiIndex'],
        'GET /api/services/{id}' => ['ServiceController', 'apiShow'],
    ],

    'views' => [
        'path' => __DIR__ . '/../Views',
        'cache' => __DIR__ . '/../../cache/views',
        'extension' => '.php',
    ],

    'database' => [
        'dsn' => 'pgsql:host=localhost;port=5432;dbname=bangkeutaipro_db',
        'options' => [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ],
    ],

    'security' => [
        'csrf_token_name' => 'csrf_token',
        'csrf_token_length' => 32,
        'encryption_key' => getenv('ENCRYPTION_KEY') ?: 'your-encryption-key-here',
    ],

    'pagination' => [
        'per_page' => 12,
        'max_links' => 5,
    ],

    'content' => [
        'excerpt_length' => 150,
        'blog_posts_per_page' => 10,
    ],
];