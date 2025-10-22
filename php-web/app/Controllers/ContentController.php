<?php

namespace App\Controllers;

use App\Models\Content;
use PDO;

/**
 * Content Controller
 * Handles content/blog and static page endpoints
 */
class ContentController extends BaseController
{
    private Content $contentModel;

    public function __construct(PDO $db)
    {
        parent::__construct($db);
        $this->contentModel = new Content($db);
    }

    /**
     * Display blog listing page
     */
    public function blogIndex(): void
    {
        $page = (int)($this->getParam('page') ?? 1);
        $limit = 10;
        $offset = ($page - 1) * $limit;

        $category = $this->getParam('category');

        if ($category) {
            $posts = $this->contentModel->getBlogPostsByCategory($category, $limit, $offset);
            $total = $this->getBlogCategoryCount($category);
        } else {
            $posts = $this->contentModel->getPublishedBlogPosts($limit, $offset);
            $total = $this->getBlogPostsCount();
        }

        $totalPages = ceil($total / $limit);
        $categories = $this->contentModel->getBlogCategories();
        $recentPosts = $this->contentModel->getRecentBlogPosts(5);

        $this->render('blog/index', [
            'posts' => $posts,
            'categories' => $categories,
            'recentPosts' => $recentPosts,
            'currentPage' => $page,
            'totalPages' => $totalPages,
            'currentCategory' => $category,
            'total' => $total
        ]);
    }

    /**
     * Display single blog post
     */
    public function blogShow(string $slug): void
    {
        $post = $this->contentModel->findBySlug($slug);

        if (!$post || $post['type'] !== 'blog_post') {
            $this->renderError(404, 'Blog post not found');
            return;
        }

        // Get related posts
        $relatedPosts = $this->contentModel->getRelatedBlogPosts($slug, $post['category'], 3);
        $recentPosts = $this->contentModel->getRecentBlogPosts(5);

        $this->render('blog/show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
            'recentPosts' => $recentPosts
        ]);
    }

    /**
     * Display static page
     */
    public function page(string $slug): void
    {
        // For now, render static templates without database lookup
        $validPages = ['about', 'contact', 'privacy', 'terms', 'careers', 'support'];

        if (!in_array($slug, $validPages)) {
            $this->renderError(404, 'Page not found');
            return;
        }

        // Define page data for static pages
        $pageData = [
            'about' => [
                'title' => 'About BangkeutAIPro',
                'content' => '<p>Welcome to BangkeutAIPro, your premier destination for cutting-edge AI solutions...</p>'
            ],
            'contact' => [
                'title' => 'Contact Us',
                'content' => '<p>Get in touch with our team...</p>'
            ],
            'privacy' => [
                'title' => 'Privacy Policy',
                'content' => '<p>Your privacy is important to us...</p>'
            ],
            'terms' => [
                'title' => 'Terms of Service',
                'content' => '<p>Terms and conditions for using our services...</p>'
            ],
            'careers' => [
                'title' => 'Careers',
                'content' => '<p>Join our team...</p>'
            ],
            'support' => [
                'title' => 'Support',
                'content' => '<p>Need help? Our support team is here for you...</p>'
            ]
        ];

        $this->render('page', [
            'page' => $pageData[$slug] ?? ['title' => ucfirst($slug), 'content' => '<p>Page content coming soon.</p>']
        ]);
    }

    /**
     * Search blog posts
     */
    public function blogSearch(): void
    {
        $query = $this->getParam('q');
        if (!$query) {
            $this->redirect('/blog');
            return;
        }

        $page = (int)($this->getParam('page') ?? 1);
        $limit = 10;
        $offset = ($page - 1) * $limit;

        $posts = $this->contentModel->searchBlogPosts($query, $limit, $offset);
        $total = $this->getBlogSearchCount($query);
        $totalPages = ceil($total / $limit);

        $categories = $this->contentModel->getBlogCategories();
        $recentPosts = $this->contentModel->getRecentBlogPosts(5);

        $this->render('blog/search', [
            'posts' => $posts,
            'categories' => $categories,
            'recentPosts' => $recentPosts,
            'currentPage' => $page,
            'totalPages' => $totalPages,
            'searchQuery' => $query,
            'total' => $total
        ]);
    }

    /**
     * API: Get blog posts
     */
    public function apiBlogIndex(): void
    {
        $this->validateRequest();

        $page = (int)($this->getParam('page') ?? 1);
        $limit = min((int)($this->getParam('limit') ?? 10), 50);
        $offset = ($page - 1) * $limit;

        $category = $this->getParam('category');

        if ($category) {
            $posts = $this->contentModel->getBlogPostsByCategory($category, $limit, $offset);
            $total = $this->getBlogCategoryCount($category);
        } else {
            $posts = $this->contentModel->getPublishedBlogPosts($limit, $offset);
            $total = $this->getBlogPostsCount();
        }

        $this->json([
            'posts' => $posts,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'totalPages' => ceil($total / $limit)
            ]
        ]);
    }

    /**
     * API: Get single blog post
     */
    public function apiBlogShow(string $slug): void
    {
        $this->validateRequest();

        $post = $this->contentModel->findBySlug($slug);

        if (!$post || $post['type'] !== 'blog_post') {
            $this->json(['error' => 'Blog post not found'], 404);
            return;
        }

        $this->json(['post' => $post]);
    }

    /**
     * API: Search blog posts
     */
    public function apiBlogSearch(): void
    {
        $this->validateRequest();

        $query = $this->getParam('q');
        if (!$query) {
            $this->json(['error' => 'Search query is required'], 400);
            return;
        }

        $limit = min((int)($this->getParam('limit') ?? 10), 50);
        $offset = (int)($this->getParam('offset') ?? 0);

        $posts = $this->contentModel->searchBlogPosts($query, $limit, $offset);
        $total = $this->getBlogSearchCount($query);

        $this->json([
            'posts' => $posts,
            'total' => $total,
            'query' => $query
        ]);
    }

    /**
     * API: Get blog categories
     */
    public function apiBlogCategories(): void
    {
        $this->validateRequest();

        $categories = $this->contentModel->getBlogCategories();

        $this->json(['categories' => $categories]);
    }

    /**
     * Get total blog posts count
     */
    private function getBlogPostsCount(): int
    {
        $stmt = $this->db->query("SELECT COUNT(*) as count FROM content WHERE type = 'blog_post' AND is_published = true");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Get blog posts count by category
     */
    private function getBlogCategoryCount(string $category): int
    {
        $stmt = $this->db->prepare("SELECT COUNT(*) as count FROM content WHERE type = 'blog_post' AND is_published = true AND category = ?");
        $stmt->execute([$category]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Get blog search count
     */
    private function getBlogSearchCount(string $query): int
    {
        $searchTerm = '%' . $query . '%';
        $stmt = $this->db->prepare("
            SELECT COUNT(*) as count FROM content
            WHERE type = 'blog_post' AND is_published = true
            AND (title ILIKE ? OR content ILIKE ? OR excerpt ILIKE ?)
        ");
        $stmt->execute([$searchTerm, $searchTerm, $searchTerm]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return (int)$result['count'];
    }

    /**
     * Validate API request
     */
    private function validateRequest(): void
    {
        // Check API key if required
        $apiKey = $this->getHeader('X-API-Key');
        if (!$apiKey) {
            $this->json(['error' => 'API key required'], 401);
            exit;
        }

        // TODO: Validate API key against database
    }
}