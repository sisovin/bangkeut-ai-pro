<?php

namespace App\Models;

use PDO;
use Exception;

/**
 * Service Model
 * Handles database operations for services
 */
class Service
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    /**
     * Find service by ID
     */
    public function findById(string $id): ?array
    {
        $stmt = $this->db->prepare("
            SELECT s.*, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            WHERE s.id = ?
            GROUP BY s.id
        ");
        $stmt->execute([$id]);
        $service = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($service) {
            $service['packages'] = $this->getPackagesForService($id);
        }

        return $service ?: null;
    }

    /**
     * Find service by slug
     */
    public function findBySlug(string $slug): ?array
    {
        $stmt = $this->db->prepare("
            SELECT s.*, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            WHERE s.slug = ?
            GROUP BY s.id
        ");
        $stmt->execute([$slug]);
        $service = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($service) {
            $service['packages'] = $this->getPackagesForService($service['id']);
        }

        return $service ?: null;
    }

    /**
     * Get all active services
     */
    public function findAllActive(int $limit = 20, int $offset = 0): array
    {
        $stmt = $this->db->prepare("
            SELECT s.*, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            WHERE s.\"isActive\" = true
            GROUP BY s.id
            ORDER BY s.\"createdAt\" DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$limit, $offset]);
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Add packages for each service
        foreach ($services as &$service) {
            $service['packages'] = $this->getPackagesForService($service['id']);
        }

        return $services;
    }

    /**
     * Get services by category
     */
    public function findByCategory(string $category, int $limit = 20, int $offset = 0): array
    {
        $stmt = $this->db->prepare("
            SELECT s.*, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            WHERE s.category = ? AND s.\"isActive\" = true
            GROUP BY s.id
            ORDER BY s.\"createdAt\" DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$category, $limit, $offset]);
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Add packages for each service
        foreach ($services as &$service) {
            $service['packages'] = $this->getPackagesForService($service['id']);
        }

        return $services;
    }

    /**
     * Get packages for a service
     */
    private function getPackagesForService(string $serviceId): array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM packages
            WHERE \"serviceId\" = ? AND \"isActive\" = true
            ORDER BY price ASC
        ");
        $stmt->execute([$serviceId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Search services
     */
    public function search(string $query, int $limit = 20, int $offset = 0): array
    {
        $searchTerm = '%' . $query . '%';
        $stmt = $this->db->prepare("
            SELECT s.*, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            WHERE s.\"isActive\" = true
            AND (s.name ILIKE ? OR s.description ILIKE ? OR s.category ILIKE ?)
            GROUP BY s.id
            ORDER BY s.\"createdAt\" DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$searchTerm, $searchTerm, $searchTerm, $limit, $offset]);
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Add packages for each service
        foreach ($services as &$service) {
            $service['packages'] = $this->getPackagesForService($service['id']);
        }

        return $services;
    }

    /**
     * Get service categories
     */
    public function getCategories(): array
    {
        $stmt = $this->db->query("
            SELECT category, COUNT(*) as count
            FROM services
            WHERE \"isActive\" = true
            GROUP BY category
            ORDER BY category
        ");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Create new service
     */
    public function create(array $data): string
    {
        $stmt = $this->db->prepare("
            INSERT INTO services (name, description, slug, category, features, \"isActive\", \"createdAt\", \"updatedAt\")
            VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");

        $features = isset($data['features']) ? json_encode($data['features']) : '{}';

        $stmt->execute([
            $data['name'],
            $data['description'],
            $data['slug'],
            $data['category'],
            $features,
            $data['is_active'] ?? true
        ]);

        return $this->db->lastInsertId();
    }

    /**
     * Update service
     */
    public function update(string $id, array $data): bool
    {
        $fields = [];
        $values = [];

        if (isset($data['name'])) {
            $fields[] = 'name = ?';
            $values[] = $data['name'];
        }

        if (isset($data['description'])) {
            $fields[] = 'description = ?';
            $values[] = $data['description'];
        }

        if (isset($data['slug'])) {
            $fields[] = 'slug = ?';
            $values[] = $data['slug'];
        }

        if (isset($data['category'])) {
            $fields[] = 'category = ?';
            $values[] = $data['category'];
        }

        if (isset($data['features'])) {
            $fields[] = 'features = ?';
            $values[] = json_encode($data['features']);
        }

        if (isset($data['is_active'])) {
            $fields[] = '\"isActive\" = ?';
            $values[] = $data['is_active'];
        }

        if (empty($fields)) {
            return false;
        }

        $fields[] = '\"updatedAt\" = NOW()';
        $values[] = $id;

        $sql = 'UPDATE services SET ' . implode(', ', $fields) . ' WHERE id = ?';
        $stmt = $this->db->prepare($sql);

        return $stmt->execute($values);
    }

    /**
     * Delete service
     */
    public function delete(string $id): bool
    {
        $stmt = $this->db->prepare('DELETE FROM services WHERE id = ?');
        return $stmt->execute([$id]);
    }

    /**
     * Get popular services (based on order count)
     */
    public function getPopular(int $limit = 6): array
    {
        $stmt = $this->db->prepare("
            SELECT s.*, COUNT(o.id) as order_count, array_agg(p.id) as package_ids
            FROM services s
            LEFT JOIN packages p ON s.id = p.\"serviceId\"
            LEFT JOIN orders o ON p.id = o.package_id
            WHERE s.\"isActive\" = true
            GROUP BY s.id
            ORDER BY order_count DESC
            LIMIT ?
        ");
        $stmt->execute([$limit]);
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Add packages for each service
        foreach ($services as &$service) {
            $service['packages'] = $this->getPackagesForService($service['id']);
        }

        return $services;
    }

    /**
     * Get active services count
     */
    public function getActiveCount(): int
    {
        $stmt = $this->db->query("SELECT COUNT(*) as count FROM services WHERE \"isActive\" = true");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Get category count
     */
    public function getCategoryCount(string $category): int
    {
        $stmt = $this->db->prepare("SELECT COUNT(*) as count FROM services WHERE category = ? AND \"isActive\" = true");
        $stmt->execute([$category]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Get search count
     */
    public function getSearchCount(string $query): int
    {
        $searchTerm = '%' . $query . '%';
        $stmt = $this->db->prepare("
            SELECT COUNT(*) as count FROM services
            WHERE \"isActive\" = true AND (name ILIKE ? OR description ILIKE ? OR category ILIKE ?)
        ");
        $stmt->execute([$searchTerm, $searchTerm, $searchTerm]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Find related services
     */
    public function findRelated(string $serviceId, string $category, int $limit = 3): array
    {
        $stmt = $this->db->prepare("
            SELECT id, name, slug, description, price, category, image_url
            FROM services
            WHERE id != ? AND category = ? AND is_active = true
            ORDER BY created_at DESC
            LIMIT ?
        ");
        $stmt->execute([$serviceId, $category, $limit]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get packages for service
     */
    public function getPackages(string $serviceId): array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM packages
            WHERE service_id = ? AND is_active = true
            ORDER BY price ASC
        ");
        $stmt->execute([$serviceId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}