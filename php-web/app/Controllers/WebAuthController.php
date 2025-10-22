<?php

namespace App\Controllers;

use App\Models\User;
use PDO;

/**
 * Web Authentication Controller
 * Handles user login, registration, and session management for web interface
 */
class WebAuthController extends BaseController
{
    private User $userModel;

    public function __construct(PDO $db)
    {
        parent::__construct($db);
        $this->userModel = new User($db);
    }

    /**
     * Login - show form or process login
     */
    public function login(): void
    {
        if ($this->isPost()) {
            // Process login
            // Validate CSRF token
            if (!$this->validateCsrfToken()) {
                $this->setFlash('error', 'Invalid request. Please try again.');
                $this->redirect('/login');
            }

            // Get and validate input
            $email = $this->getParam('email');
            $password = $this->getParam('password');
            $remember = $this->getParam('remember') === 'on';

            $errors = $this->validateLoginData($email, $password);

            if (!empty($errors)) {
                $this->setFlash('error', implode('<br>', $errors));
                $this->redirect('/login');
            }

            // Attempt login
            $user = $this->userModel->findByEmail($email);

            if (!$user || !password_verify($password, $user['password_hash'])) {
                $this->setFlash('error', 'Invalid email or password.');
                $this->redirect('/login');
            }

            // Check if user is active
            if (!$user['is_active']) {
                $this->setFlash('error', 'Your account has been deactivated. Please contact support.');
                $this->redirect('/login');
            }

            // Set session
            $this->setSession('user_id', $user['id']);
            $this->setSession('user_email', $user['email']);
            $this->setSession('user_name', $user['name']);
            $this->setSession('user_role', $user['role']);

            // Set remember me cookie if requested
            if ($remember) {
                $token = bin2hex(random_bytes(32));
                $this->userModel->updateRememberToken($user['id'], $token);

                setcookie('remember_token', $token, time() + (30 * 24 * 60 * 60), '/', '', true, true); // 30 days
            }

            // Log login activity
            $this->userModel->logActivity($user['id'], 'login', 'User logged in');

            $this->setFlash('success', 'Welcome back, ' . htmlspecialchars($user['name']) . '!');
            $this->redirect('/dashboard');
        }

        // Show login form
        // Redirect if already logged in
        if ($this->isAuthenticated()) {
            $this->redirect('/dashboard');
        }

        $this->render('auth/login', [
            'pageTitle' => 'Login',
            'csrfToken' => $this->generateCsrfToken()
        ]);
    }

    /**
     * Register - show form or process registration
     */
    public function register(): void
    {
        if ($this->isPost()) {
            // Process registration
            // Validate CSRF token
            if (!$this->validateCsrfToken()) {
                $this->setFlash('error', 'Invalid request. Please try again.');
                $this->redirect('/register');
            }

            // Get and validate input
            $name = $this->getParam('name');
            $email = $this->getParam('email');
            $password = $this->getParam('password');
            $passwordConfirm = $this->getParam('password_confirm');
            $agreeTerms = $this->getParam('agree_terms') === 'on';

            $errors = $this->validateRegisterData($name, $email, $password, $passwordConfirm, $agreeTerms);

            if (!empty($errors)) {
                $this->setFlash('error', implode('<br>', $errors));
                $this->redirect('/register');
            }

            // Check if email already exists
            if ($this->userModel->findByEmail($email)) {
                $this->setFlash('error', 'An account with this email already exists.');
                $this->redirect('/register');
            }

            // Create user
            $userData = [
                'name' => $name,
                'email' => $email,
                'password_hash' => password_hash($password, PASSWORD_ARGON2ID),
                'role' => 'user',
                'is_active' => true
            ];

            $userId = $this->userModel->create($userData);

            if (!$userId) {
                $this->setFlash('error', 'Registration failed. Please try again.');
                $this->redirect('/register');
            }

            // Set session
            $this->setSession('user_id', $userId);
            $this->setSession('user_email', $email);
            $this->setSession('user_name', $name);
            $this->setSession('user_role', 'user');

            // Log registration activity
            $this->userModel->logActivity($userId, 'register', 'User registered');

            $this->setFlash('success', 'Welcome to Bangkeut AI Pro! Your account has been created successfully.');
            $this->redirect('/dashboard');
        }

        // Show registration form
        // Redirect if already logged in
        if ($this->isAuthenticated()) {
            $this->redirect('/dashboard');
        }

        $this->render('auth/register', [
            'pageTitle' => 'Sign Up',
            'csrfToken' => $this->generateCsrfToken()
        ]);
    }

    /**
     * Logout user
     */
    public function logout(): void
    {
        // Log logout activity
        if ($this->isAuthenticated()) {
            $userId = $this->getSession('user_id');
            $this->userModel->logActivity($userId, 'logout', 'User logged out');
        }

        // Clear session
        session_destroy();

        // Clear remember me cookie
        if (isset($_COOKIE['remember_token'])) {
            setcookie('remember_token', '', time() - 3600, '/', '', true, true);
        }

        $this->redirect('/');
    }

    /**
     * Forgot password - show form or process request
     */
    public function forgotPassword(): void
    {
        if ($this->isPost()) {
            // Process forgot password
            $email = $this->getParam('email');

            if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $this->setFlash('error', 'Please enter a valid email address.');
                $this->redirect('/forgot-password');
            }

            $user = $this->userModel->findByEmail($email);

            if ($user) {
                // Generate reset token
                $resetToken = bin2hex(random_bytes(32));
                $this->userModel->setPasswordResetToken($user['id'], $resetToken);

                // TODO: Send email with reset link
                // For now, just show success message
                $this->setFlash('success', 'If an account with that email exists, we have sent you a password reset link.');
            } else {
                // Don't reveal if email exists or not for security
                $this->setFlash('success', 'If an account with that email exists, we have sent you a password reset link.');
            }

            $this->redirect('/forgot-password');
        }

        // Show forgot password form
        if ($this->isAuthenticated()) {
            $this->redirect('/dashboard');
        }

        $this->render('auth/forgot-password', [
            'pageTitle' => 'Forgot Password',
            'csrfToken' => $this->generateCsrfToken()
        ]);
    }

    /**
     * Check if user is logged in via remember token
     */
    public function checkRememberToken(): void
    {
        if (isset($_COOKIE['remember_token'])) {
            $user = $this->userModel->findByRememberToken($_COOKIE['remember_token']);

            if ($user && $user['is_active']) {
                $this->setSession('user_id', $user['id']);
                $this->setSession('user_email', $user['email']);
                $this->setSession('user_name', $user['name']);
                $this->setSession('user_role', $user['role']);
            } else {
                // Invalid token, clear cookie
                setcookie('remember_token', '', time() - 3600, '/', '', true, true);
            }
        }
    }

    /**
     * Validate login data
     */
    private function validateLoginData(?string $email, ?string $password): array
    {
        $errors = [];

        if (empty($email)) {
            $errors[] = 'Email is required.';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Please enter a valid email address.';
        }

        if (empty($password)) {
            $errors[] = 'Password is required.';
        }

        return $errors;
    }

    /**
     * Validate registration data
     */
    private function validateRegisterData(?string $name, ?string $email, ?string $password, ?string $passwordConfirm, bool $agreeTerms): array
    {
        $errors = [];

        if (empty($name) || strlen($name) < 2) {
            $errors[] = 'Name must be at least 2 characters long.';
        }

        if (empty($email)) {
            $errors[] = 'Email is required.';
        } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'Please enter a valid email address.';
        }

        if (empty($password)) {
            $errors[] = 'Password is required.';
        } elseif (strlen($password) < 8) {
            $errors[] = 'Password must be at least 8 characters long.';
        } elseif (!preg_match('/[A-Z]/', $password) || !preg_match('/[a-z]/', $password) || !preg_match('/[0-9]/', $password)) {
            $errors[] = 'Password must contain at least one uppercase letter, one lowercase letter, and one number.';
        }

        if ($password !== $passwordConfirm) {
            $errors[] = 'Passwords do not match.';
        }

        if (!$agreeTerms) {
            $errors[] = 'You must agree to the Terms of Service and Privacy Policy.';
        }

        return $errors;
    }
}