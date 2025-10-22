<?php

namespace App\Models;

use PDO;
use Exception;

class User
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    public function findById(string $id): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        return $user ?: null;
    }

    public function findByEmail(string $email): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        return $user ?: null;
    }

    public function create(array $data): string
    {
        $stmt = $this->db->prepare("
            INSERT INTO users (email, password, first_name, last_name, role, is_active, is_verified, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");

        $stmt->execute([
            $data['email'],
            $data['password'],
            $data['firstName'] ?? null,
            $data['lastName'] ?? null,
            $data['role'] ?? 'USER',
            $data['is_active'] ?? true,
            $data['is_verified'] ?? false
        ]);

        return $this->db->lastInsertId();
    }

    public function updateLastLogin(string $id): bool
    {
        $stmt = $this->db->prepare("UPDATE users SET last_login = NOW(), updated_at = NOW() WHERE id = ?");
        return $stmt->execute([$id]);
    }

    public function update(string $id, array $data): bool
    {
        $fields = [];
        $values = [];

        foreach ($data as $key => $value) {
            $fields[] = "{$key} = ?";
            $values[] = $value;
        }

        $fields[] = "updated_at = NOW()";
        $values[] = $id;

        $sql = "UPDATE users SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $this->db->prepare($sql);

        return $stmt->execute($values);
    }

    public function delete(string $id): bool
    {
        $stmt = $this->db->prepare("DELETE FROM users WHERE id = ?");
        return $stmt->execute([$id]);
    }

    public function getAll(int $limit = 50, int $offset = 0): array
    {
        $stmt = $this->db->prepare("SELECT * FROM users ORDER BY created_at DESC LIMIT ? OFFSET ?");
        $stmt->execute([$limit, $offset]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function count(): int
    {
        $stmt = $this->db->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Update remember token
     */
    public function updateRememberToken(string $id, string $token): bool
    {
        $stmt = $this->db->prepare("UPDATE users SET remember_token = ?, updated_at = NOW() WHERE id = ?");
        return $stmt->execute([$token, $id]);
    }

    /**
     * Find user by remember token
     */
    public function findByRememberToken(string $token): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE remember_token = ? AND is_active = true");
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Set password reset token
     */
    public function setPasswordResetToken(string $id, string $token): bool
    {
        $stmt = $this->db->prepare("UPDATE users SET reset_token = ?, reset_token_expires = NOW() + INTERVAL '1 hour', updated_at = NOW() WHERE id = ?");
        return $stmt->execute([$token, $id]);
    }

    /**
     * Find user by reset token
     */
    public function findByResetToken(string $token): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE reset_token = ? AND reset_token_expires > NOW() AND is_active = true");
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Update password
     */
    public function updatePassword(string $id, string $passwordHash): bool
    {
        $stmt = $this->db->prepare("UPDATE users SET password_hash = ?, reset_token = NULL, reset_token_expires = NULL, updated_at = NOW() WHERE id = ?");
        return $stmt->execute([$passwordHash, $id]);
    }

    /**
     * Log user activity
     */
    public function logActivity(string $userId, string $action, string $description): bool
    {
        $stmt = $this->db->prepare("
            INSERT INTO user_activity (user_id, action, description, ip_address, user_agent, created_at)
            VALUES (?, ?, ?, ?, ?, NOW())
        ");

        $ipAddress = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
        $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? 'unknown';

        return $stmt->execute([$userId, $action, $description, $ipAddress, $userAgent]);
    }
}