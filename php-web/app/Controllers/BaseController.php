<?php

namespace App\Controllers;

use PDO;
use Exception;
use Config;

/**
 * Base Controller
 * Provides common functionality for all controllers
 */
abstract class BaseController
{
    protected PDO $db;
    protected array $request = [];
    protected array $session = [];
    protected array $filters = [];
    protected string $viewFile;

    public function __construct(PDO $db)
    {
        $this->db = $db;
        $this->initializeRequest();
        $this->initializeSession();
    }

    /**
     * Initialize request data
     */
    protected function initializeRequest(): void
    {
        $this->request = [
            'get' => $_GET,
            'post' => $_POST,
            'files' => $_FILES,
            'server' => $_SERVER,
            'method' => $_SERVER['REQUEST_METHOD'] ?? 'GET',
            'uri' => $_SERVER['REQUEST_URI'] ?? '/',
            'headers' => $this->getHeaders(),
        ];
    }

    /**
     * Initialize session
     */
    protected function initializeSession(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        $this->session = &$_SESSION;
    }

    /**
     * Get request headers
     */
    protected function getHeaders(): array
    {
        $headers = [];
        foreach ($_SERVER as $key => $value) {
            if (strpos($key, 'HTTP_') === 0) {
                $headerKey = str_replace('HTTP_', '', $key);
                $headerKey = str_replace('_', '-', $headerKey);
                $headerKey = ucwords(strtolower($headerKey), '-');
                $headers[$headerKey] = $value;
            }
        }
        return $headers;
    }

    /**
     * Get request header
     */
    protected function getHeader(string $name): ?string
    {
        $headerName = 'HTTP_' . strtoupper(str_replace('-', '_', $name));
        return $this->request['server'][$headerName] ?? null;
    }

    /**
     * Get request parameter
     */
    protected function getParam(string $key, $default = null)
    {
        return $this->request['get'][$key] ?? $this->request['post'][$key] ?? $default;
    }

    /**
     * Get all request parameters
     */
    protected function getParams(): array
    {
        return array_merge($this->request['get'], $this->request['post']);
    }

    /**
     * Check if request is POST
     */
    protected function isPost(): bool
    {
        return $this->request['method'] === 'POST';
    }

    /**
     * Check if request is GET
     */
    protected function isGet(): bool
    {
        return $this->request['method'] === 'GET';
    }

    /**
     * Check if request is AJAX
     */
    protected function isAjax(): bool
    {
        return isset($this->request['headers']['X-Requested-With']) &&
               $this->request['headers']['X-Requested-With'] === 'XMLHttpRequest';
    }

    /**
     * Set session value
     */
    protected function setSession(string $key, $value): void
    {
        $this->session[$key] = $value;
    }

    /**
     * Get session value
     */
    protected function getSession(string $key, $default = null)
    {
        return $this->session[$key] ?? $default;
    }

    /**
     * Remove session value
     */
    protected function removeSession(string $key): void
    {
        unset($this->session[$key]);
    }

    /**
     * Check if user is authenticated
     */
    protected function isAuthenticated(): bool
    {
        return isset($this->session['user_id']) && !empty($this->session['user_id']);
    }

    /**
     * Get current user
     */
    protected function getCurrentUser(): ?array
    {
        if (!$this->isAuthenticated()) {
            return null;
        }

        $userId = $this->session['user_id'];
        $stmt = $this->db->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Require authentication
     */
    protected function requireAuth(): void
    {
        if (!$this->isAuthenticated()) {
            $this->redirect('/login');
        }
    }

    /**
     * Generate CSRF token
     */
    protected function generateCsrfToken(): string
    {
        $token = bin2hex(random_bytes(32));
        $this->setSession('csrf_token', $token);
        return $token;
    }

    /**
     * Validate CSRF token
     */
    protected function validateCsrfToken(?string $token = null): bool
    {
        $sessionToken = $this->getSession('csrf_token');
        $requestToken = $token ?? $this->getParam('csrf_token');

        if (!$sessionToken || !$requestToken) {
            return false;
        }

        return hash_equals($sessionToken, $requestToken);
    }

    /**
     * Apply data filtering
     */
    protected function applyFilters(array $data, array $rules = []): array
    {
        $filtered = [];

        foreach ($data as $key => $value) {
            $rule = $rules[$key] ?? 'string';

            switch ($rule) {
                case 'string':
                    $filtered[$key] = is_string($value) ? trim($value) : '';
                    break;
                case 'int':
                    $filtered[$key] = (int)$value;
                    break;
                case 'float':
                    $filtered[$key] = (float)$value;
                    break;
                case 'email':
                    $filtered[$key] = filter_var($value, FILTER_SANITIZE_EMAIL);
                    break;
                case 'url':
                    $filtered[$key] = filter_var($value, FILTER_SANITIZE_URL);
                    break;
                case 'boolean':
                    $filtered[$key] = (bool)$value;
                    break;
                default:
                    $filtered[$key] = $value;
            }
        }

        return $filtered;
    }

    /**
     * Validate data
     */
    protected function validate(array $data, array $rules): array
    {
        $errors = [];

        foreach ($rules as $field => $rule) {
            $value = $data[$field] ?? null;

            if (is_string($rule)) {
                $rule = explode('|', $rule);
            }

            foreach ($rule as $validation) {
                if ($validation === 'required' && empty($value)) {
                    $errors[$field] = "$field is required";
                    break;
                }

                if ($validation === 'email' && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
                    $errors[$field] = "$field must be a valid email";
                    break;
                }

                if (strpos($validation, 'min:') === 0) {
                    $min = (int)substr($validation, 4);
                    if (strlen($value) < $min) {
                        $errors[$field] = "$field must be at least $min characters";
                        break;
                    }
                }

                if (strpos($validation, 'max:') === 0) {
                    $max = (int)substr($validation, 4);
                    if (strlen($value) > $max) {
                        $errors[$field] = "$field must not exceed $max characters";
                        break;
                    }
                }
            }
        }

        return $errors;
    }

    /**
     * Render view with layout
     */
    protected function render(string $view, array $data = [], string $layout = 'layout'): void
    {
        // Add base URL to data
        $data['baseUrl'] = Config::get('app.base_url', '');

        extract($data);

        // Set view file path for layout
        $viewFile = __DIR__ . '/../Views/' . $view . '.php';
        $layoutFile = __DIR__ . '/../Views/' . $layout . '.php';

        if (!file_exists($viewFile)) {
            throw new Exception("View file not found: $viewFile");
        }

        if (!file_exists($layoutFile)) {
            throw new Exception("Layout file not found: $layoutFile");
        }

        // Make viewFile available to layout
        $this->viewFile = $viewFile;

        include $layoutFile;
    }

    /**
     * Render JSON response
     */
    protected function json(array $data, int $statusCode = 200): void
    {
        http_response_code($statusCode);
        header('Content-Type: application/json');
        echo json_encode($data);
        exit;
    }

    /**
     * Generate URL with base path
     */
    protected function url(string $path = ''): string
    {
        $baseUrl = Config::get('app.base_url', '');
        return $baseUrl . '/' . ltrim($path, '/');
    }

    /**
     * Redirect to URL
     */
    protected function redirect(string $url, int $statusCode = 302): void
    {
        http_response_code($statusCode);
        header("Location: $url");
        exit;
    }

    /**
     * Set flash message
     */
    protected function setFlash(string $type, string $message): void
    {
        $this->setSession('flash', [
            'type' => $type,
            'message' => $message
        ]);
    }

    /**
     * Get flash message
     */
    protected function getFlash(): ?array
    {
        $flash = $this->getSession('flash');
        $this->removeSession('flash');
        return $flash;
    }

    /**
     * Render error page
     */
    protected function renderError(int $code, string $message): void
    {
        http_response_code($code);
        $this->render('errors/' . $code, [
            'message' => $message,
            'code' => $code
        ]);
    }
}