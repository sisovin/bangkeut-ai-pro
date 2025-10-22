<?php

namespace App\Controllers;

use App\Models\User;
use PDO;
use Exception;

class AuthController
{
    private PDO $db;
    private string $jwtSecret;

    public function __construct(PDO $db, string $jwtSecret)
    {
        $this->db = $db;
        $this->jwtSecret = $jwtSecret;
    }

    public function login(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if (!$input || !isset($input['email']) || !isset($input['password'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Email and password required']);
            return;
        }

        $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
        $password = $input['password'];

        try {
            $userModel = new User($this->db);
            $user = $userModel->findByEmail($email);

            if (!$user || !password_verify($password, $user['password'])) {
                http_response_code(401);
                echo json_encode(['error' => 'Invalid credentials']);
                return;
            }

            if (!$user['is_active']) {
                http_response_code(401);
                echo json_encode(['error' => 'Account is inactive']);
                return;
            }

            // Update last login
            $userModel->updateLastLogin($user['id']);

            // Generate JWT tokens
            $accessToken = $this->generateJWT($user, 3600); // 1 hour
            $refreshToken = $this->generateJWT($user, 604800); // 7 days

            // Store refresh token
            $this->storeRefreshToken($user['id'], $refreshToken);

            http_response_code(200);
            echo json_encode([
                'accessToken' => $accessToken,
                'refreshToken' => $refreshToken,
                'user' => [
                    'id' => $user['id'],
                    'email' => $user['email'],
                    'firstName' => $user['first_name'],
                    'lastName' => $user['last_name'],
                    'role' => $user['role'],
                    'isActive' => (bool)$user['is_active'],
                    'isVerified' => (bool)$user['is_verified']
                ]
            ]);

        } catch (Exception $e) {
            error_log("Login error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(['error' => 'Internal server error']);
        }
    }

    public function signup(): void
    {
        $input = json_decode(file_get_contents('php://input'), true);

        if (!$input || !isset($input['email']) || !isset($input['password'])) {
            http_response_code(400);
            echo json_encode(['error' => 'Email and password required']);
            return;
        }

        $email = filter_var($input['email'], FILTER_SANITIZE_EMAIL);
        $password = $input['password'];

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid email format']);
            return;
        }

        if (strlen($password) < 8) {
            http_response_code(400);
            echo json_encode(['error' => 'Password must be at least 8 characters']);
            return;
        }

        try {
            $userModel = new User($this->db);

            // Check if user exists
            if ($userModel->findByEmail($email)) {
                http_response_code(400);
                echo json_encode(['error' => 'Email already registered']);
                return;
            }

            // Hash password
            $hashedPassword = password_hash($password, PASSWORD_ARGON2ID);

            // Create user
            $userId = $userModel->create([
                'email' => $email,
                'password' => $hashedPassword,
                'role' => 'USER',
                'is_active' => true,
                'is_verified' => false
            ]);

            $user = $userModel->findById($userId);

            http_response_code(201);
            echo json_encode([
                'id' => $user['id'],
                'email' => $user['email'],
                'firstName' => $user['first_name'],
                'lastName' => $user['last_name'],
                'role' => $user['role'],
                'isActive' => (bool)$user['is_active'],
                'isVerified' => (bool)$user['is_verified'],
                'createdAt' => $user['created_at']
            ]);

        } catch (Exception $e) {
            error_log("Signup error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(['error' => 'Internal server error']);
        }
    }

    public function refresh(): void
    {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';

        if (!preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            http_response_code(401);
            echo json_encode(['error' => 'No token provided']);
            return;
        }

        $refreshToken = $matches[1];

        try {
            $payload = $this->validateJWT($refreshToken);

            if (!$payload) {
                http_response_code(401);
                echo json_encode(['error' => 'Invalid token']);
                return;
            }

            // Check if refresh token exists in database
            $stmt = $this->db->prepare("SELECT * FROM refresh_tokens WHERE token = ? AND expires_at > NOW()");
            $stmt->execute([$refreshToken]);
            $tokenRecord = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$tokenRecord) {
                http_response_code(401);
                echo json_encode(['error' => 'Invalid or expired refresh token']);
                return;
            }

            $userModel = new User($this->db);
            $user = $userModel->findById($tokenRecord['user_id']);

            if (!$user || !$user['is_active']) {
                http_response_code(401);
                echo json_encode(['error' => 'User not found or inactive']);
                return;
            }

            // Generate new tokens
            $accessToken = $this->generateJWT($user, 3600);
            $newRefreshToken = $this->generateJWT($user, 604800);

            // Update refresh token
            $this->updateRefreshToken($tokenRecord['id'], $newRefreshToken);

            http_response_code(200);
            echo json_encode([
                'accessToken' => $accessToken,
                'refreshToken' => $newRefreshToken,
                'user' => [
                    'id' => $user['id'],
                    'email' => $user['email'],
                    'firstName' => $user['first_name'],
                    'lastName' => $user['last_name'],
                    'role' => $user['role'],
                    'isActive' => (bool)$user['is_active'],
                    'isVerified' => (bool)$user['is_verified']
                ]
            ]);

        } catch (Exception $e) {
            error_log("Refresh error: " . $e->getMessage());
            http_response_code(500);
            echo json_encode(['error' => 'Internal server error']);
        }
    }

    private function generateJWT(array $user, int $expiresIn): string
    {
        $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
        $payload = json_encode([
            'userId' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
            'iat' => time(),
            'exp' => time() + $expiresIn
        ]);

        $headerEncoded = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
        $payloadEncoded = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));

        $signature = hash_hmac('sha256', $headerEncoded . "." . $payloadEncoded, $this->jwtSecret, true);
        $signatureEncoded = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));

        return $headerEncoded . "." . $payloadEncoded . "." . $signatureEncoded;
    }

    private function validateJWT(string $token): ?array
    {
        $parts = explode('.', $token);
        if (count($parts) !== 3) {
            return null;
        }

        $header = $parts[0];
        $payload = $parts[1];
        $signature = $parts[2];

        $expectedSignature = hash_hmac('sha256', $header . "." . $payload, $this->jwtSecret, true);
        $expectedSignatureEncoded = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($expectedSignature));

        if (!hash_equals($signature, $expectedSignatureEncoded)) {
            return null;
        }

        $payloadDecoded = json_decode(base64_decode(str_replace(['-', '_'], ['+', '/'], $payload)), true);

        if (!$payloadDecoded || !isset($payloadDecoded['exp']) || $payloadDecoded['exp'] < time()) {
            return null;
        }

        return $payloadDecoded;
    }

    private function storeRefreshToken(string $userId, string $token): void
    {
        $expiresAt = date('Y-m-d H:i:s', time() + 604800); // 7 days

        $stmt = $this->db->prepare("INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)");
        $stmt->execute([$userId, $token, $expiresAt]);
    }

    private function updateRefreshToken(int $tokenId, string $newToken): void
    {
        $expiresAt = date('Y-m-d H:i:s', time() + 604800);

        $stmt = $this->db->prepare("UPDATE refresh_tokens SET token = ?, expires_at = ? WHERE id = ?");
        $stmt->execute([$newToken, $expiresAt, $tokenId]);
    }
}