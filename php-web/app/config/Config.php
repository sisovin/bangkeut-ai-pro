<?php

/**
 * Configuration Management
 * Central configuration for the PHP MVC application
 */

class Config
{
    private static array $config = [];

    /**
     * Load configuration from file
     */
    public static function load(?string $configFile = null): void
    {
        $configFile = $configFile ?? __DIR__ . '/app.php';

        if (file_exists($configFile)) {
            $config = require $configFile;
            self::$config = array_merge(self::$config, $config);
        }

        // Load environment variables
        self::loadEnvironmentVariables();
    }

    /**
     * Get configuration value
     */
    public static function get(string $key, $default = null)
    {
        $keys = explode('.', $key);
        $value = self::$config;

        foreach ($keys as $k) {
            if (!isset($value[$k])) {
                return $default;
            }
            $value = $value[$k];
        }

        return $value;
    }

    /**
     * Set configuration value
     */
    public static function set(string $key, $value): void
    {
        $keys = explode('.', $key);
        $config = &self::$config;

        foreach ($keys as $k) {
            if (!isset($config[$k])) {
                $config[$k] = [];
            }
            $config = &$config[$k];
        }

        $config = $value;
    }

    /**
     * Check if configuration key exists
     */
    public static function has(string $key): bool
    {
        $keys = explode('.', $key);
        $value = self::$config;

        foreach ($keys as $k) {
            if (!isset($value[$k])) {
                return false;
            }
            $value = $value[$k];
        }

        return true;
    }

    /**
     * Get all configuration
     */
    public static function all(): array
    {
        return self::$config;
    }

    /**
     * Load environment variables
     */
    private static function loadEnvironmentVariables(): void
    {
        // Load .env file if it exists
        $envFile = __DIR__ . '/../../.env';
        if (file_exists($envFile)) {
            $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
            foreach ($lines as $line) {
                if (strpos(trim($line), '#') === 0) {
                    continue;
                }

                list($name, $value) = explode('=', $line, 2);
                $name = trim($name);
                $value = trim($value);

                if (!array_key_exists($name, $_SERVER) && !array_key_exists($name, $_ENV)) {
                    putenv(sprintf('%s=%s', $name, $value));
                    $_ENV[$name] = $value;
                    $_SERVER[$name] = $value;
                }
            }
        }

        // Set default configuration from environment
        self::$config = array_merge(self::$config, [
            'app' => [
                'name' => getenv('APP_NAME') ?: 'BangkeutAIPro',
                'env' => getenv('APP_ENV') ?: 'production',
                'debug' => getenv('APP_DEBUG') === 'true',
                'url' => getenv('APP_URL') ?: 'https://bangkeut-ai-pro.test/php-web/',
                'timezone' => getenv('APP_TIMEZONE') ?: 'UTC',
            ],
            'database' => [
                'host' => getenv('DB_HOST') ?: 'localhost',
                'port' => getenv('DB_PORT') ?: 5432,
                'database' => getenv('DB_DATABASE') ?: 'bangkeutaipro_db',
                'username' => getenv('DB_USERNAME') ?: 'postgres',
                'password' => getenv('DB_PASSWORD') ?: '',
                'charset' => getenv('DB_CHARSET') ?: 'utf8',
            ],
            'api' => [
                'base_url' => getenv('API_BASE_URL') ?: 'http://localhost:3333/api',
                'timeout' => (int)(getenv('API_TIMEOUT') ?: 30),
            ],
            'session' => [
                'lifetime' => (int)(getenv('SESSION_LIFETIME') ?: 7200), // 2 hours
                'secure' => getenv('SESSION_SECURE') === 'true',
                'httponly' => getenv('SESSION_HTTPONLY') !== 'false',
                'samesite' => getenv('SESSION_SAMESITE') ?: 'Lax',
            ],
            'cache' => [
                'enabled' => getenv('CACHE_ENABLED') !== 'false',
                'ttl' => (int)(getenv('CACHE_TTL') ?: 3600), // 1 hour
            ],
        ]);
    }
}

// Load configuration on include
Config::load();