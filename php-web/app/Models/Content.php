<?php

namespace App\Models;

use PDO;

/**
 * Content Model
 * Handles database operations for content/blog posts
 */
class Content
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    /**
     * Find content by ID
     */
    public function findById(int $id): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM content WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Find content by slug
     */
    public function findBySlug(string $slug): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM content WHERE slug = ? AND is_published = true");
        $stmt->execute([$slug]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Get all published blog posts
     */
    public function getPublishedBlogPosts(int $limit = 10, int $offset = 0): array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM content
            WHERE type = 'blog_post' AND is_published = true
            ORDER BY published_at DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$limit, $offset]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get blog posts by category
     */
    public function getBlogPostsByCategory(string $category, int $limit = 10, int $offset = 0): array
    {
        $stmt = $this->db->prepare("
            SELECT * FROM content
            WHERE type = 'blog_post' AND is_published = true AND category = ?
            ORDER BY published_at DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$category, $limit, $offset]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Search blog posts
     */
    public function searchBlogPosts(string $query, int $limit = 10, int $offset = 0): array
    {
        $searchTerm = '%' . $query . '%';
        $stmt = $this->db->prepare("
            SELECT * FROM content
            WHERE type = 'blog_post' AND is_published = true
            AND (title ILIKE ? OR content ILIKE ? OR excerpt ILIKE ?)
            ORDER BY published_at DESC
            LIMIT ? OFFSET ?
        ");
        $stmt->execute([$searchTerm, $searchTerm, $searchTerm, $limit, $offset]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get blog categories
     */
    public function getBlogCategories(): array
    {
        $stmt = $this->db->query("
            SELECT category, COUNT(*) as count
            FROM content
            WHERE type = 'blog_post' AND is_published = true
            GROUP BY category
            ORDER BY category
        ");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get page content by slug
     */
    public function getPageBySlug(string $slug): ?array
    {
        $stmt = $this->db->prepare("SELECT * FROM content WHERE type = 'page' AND slug = ? AND is_published = true");
        $stmt->execute([$slug]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    /**
     * Get recent blog posts
     */
    public function getRecentBlogPosts(int $limit = 5): array
    {
        $stmt = $this->db->prepare("
            SELECT id, title, slug, excerpt, published_at
            FROM content
            WHERE type = 'blog_post' AND is_published = true
            ORDER BY published_at DESC
            LIMIT ?
        ");
        $stmt->execute([$limit]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Get related blog posts
     */
    public function getRelatedBlogPosts(string $currentSlug, string $category, int $limit = 3): array
    {
        $stmt = $this->db->prepare("
            SELECT id, title, slug, excerpt, published_at
            FROM content
            WHERE type = 'blog_post' AND is_published = true
            AND slug != ? AND category = ?
            ORDER BY published_at DESC
            LIMIT ?
        ");
        $stmt->execute([$currentSlug, $category, $limit]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Create new content
     */
    public function create(array $data): int
    {
        $stmt = $this->db->prepare("
            INSERT INTO content (title, slug, content, excerpt, type, category, is_published, published_at, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())
        ");

        $publishedAt = $data['is_published'] ? 'NOW()' : null;

        $stmt->execute([
            $data['title'],
            $data['slug'],
            $data['content'],
            $data['excerpt'] ?? null,
            $data['type'] ?? 'blog_post',
            $data['category'] ?? null,
            $data['is_published'] ?? false,
            $publishedAt
        ]);

        return (int)$this->db->lastInsertId();
    }

    /**
     * Update content
     */
    public function update(int $id, array $data): bool
    {
        $fields = [];
        $values = [];

        if (isset($data['title'])) {
            $fields[] = 'title = ?';
            $values[] = $data['title'];
        }

        if (isset($data['slug'])) {
            $fields[] = 'slug = ?';
            $values[] = $data['slug'];
        }

        if (isset($data['content'])) {
            $fields[] = 'content = ?';
            $values[] = $data['content'];
        }

        if (isset($data['excerpt'])) {
            $fields[] = 'excerpt = ?';
            $values[] = $data['excerpt'];
        }

        if (isset($data['type'])) {
            $fields[] = 'type = ?';
            $values[] = $data['type'];
        }

        if (isset($data['category'])) {
            $fields[] = 'category = ?';
            $values[] = $data['category'];
        }

        if (isset($data['is_published'])) {
            $fields[] = 'is_published = ?';
            $values[] = $data['is_published'];
            if ($data['is_published']) {
                $fields[] = 'published_at = NOW()';
            }
        }

        if (empty($fields)) {
            return false;
        }

        $fields[] = 'updated_at = NOW()';
        $values[] = $id;

        $sql = 'UPDATE content SET ' . implode(', ', $fields) . ' WHERE id = ?';
        $stmt = $this->db->prepare($sql);

        return $stmt->execute($values);
    }

    /**
     * Delete content
     */
    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare('DELETE FROM content WHERE id = ?');
        return $stmt->execute([$id]);
    }

    /**
     * Get content statistics
     */
    public function getStats(): array
    {
        $stmt = $this->db->query("
            SELECT
                COUNT(CASE WHEN type = 'blog_post' THEN 1 END) as blog_posts,
                COUNT(CASE WHEN type = 'page' THEN 1 END) as pages,
                COUNT(CASE WHEN is_published = true THEN 1 END) as published,
                COUNT(CASE WHEN is_published = false THEN 1 END) as drafts
            FROM content
        ");
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}