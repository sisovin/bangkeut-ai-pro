<?php

namespace App\Controllers;

use App\Models\Service;
use PDO;
use Exception;

/**
 * Service Controller
 * Handles service-related web and API endpoints
 */
class ServiceController extends BaseController
{
    private Service $serviceModel;

    public function __construct(PDO $db)
    {
        parent::__construct($db);
        $this->serviceModel = new Service($db);
    }

    public function index(): void
    {
        // Apply input filtering and validation
        $filteredData = $this->applyFilters($this->getParams());

        $page = (int)($filteredData['page'] ?? $this->getParam('page') ?? 1);
        $limit = 12;
        $offset = ($page - 1) * $limit;

        $category = $filteredData['category'] ?? $this->getParam('category');
        $search = $filteredData['search'] ?? $this->getParam('search');

        if ($search) {
            $services = $this->serviceModel->search($search, $limit, $offset);
            $total = $this->serviceModel->getSearchCount($search);
        } elseif ($category) {
            $services = $this->serviceModel->findByCategory($category, $limit, $offset);
            $total = $this->serviceModel->getCategoryCount($category);
        } else {
            $services = $this->serviceModel->findAllActive($limit, $offset);
            $total = $this->serviceModel->getActiveCount();
        }

        $totalPages = ceil($total / $limit);
        $categories = $this->serviceModel->getCategories();

        $this->render('services/index', [
            'services' => $services,
            'categories' => $categories,
            'currentPage' => $page,
            'totalPages' => $totalPages,
            'currentCategory' => $category,
            'searchQuery' => $search,
            'total' => $total
        ]);
    }

    /**
     * Display single service details
     */
    public function show(string $slug): void
    {
        $service = $this->serviceModel->findBySlug($slug);

        if (!$service) {
            $this->renderError(404, 'Service not found');
            return;
        }

        // Get related services
        $relatedServices = $this->serviceModel->findRelated($service['id'], $service['category'], 3);

        // Get service packages
        $packages = $this->serviceModel->getPackages($service['id']);

        $this->render('services/show', [
            'service' => $service,
            'relatedServices' => $relatedServices,
            'packages' => $packages
        ]);
    }

    /**
     * API: Get services list
     */
    public function apiIndex(): void
    {
        $this->validateRequest();

        $page = (int)($this->getParam('page') ?? 1);
        $limit = min((int)($this->getParam('limit') ?? 10), 50);
        $offset = ($page - 1) * $limit;

        $category = $this->getParam('category');
        $search = $this->getParam('search');

        if ($search) {
            $services = $this->serviceModel->search($search, $limit, $offset);
            $total = $this->serviceModel->getSearchCount($search);
        } elseif ($category) {
            $services = $this->serviceModel->findByCategory($category, $limit, $offset);
            $total = $this->serviceModel->getCategoryCount($category);
        } else {
            $services = $this->serviceModel->findAllActive($limit, $offset);
            $total = $this->serviceModel->getActiveCount();
        }

        $this->json([
            'services' => $services,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'totalPages' => ceil($total / $limit)
            ]
        ]);
    }

    /**
     * API: Get single service
     */
    public function apiShow(int $id): void
    {
        $this->validateRequest();

        $service = $this->serviceModel->findById($id);

        if (!$service) {
            $this->json(['error' => 'Service not found'], 404);
            return;
        }

        // Get service packages
        $packages = $this->serviceModel->getPackages($service['id']);

        $this->json([
            'service' => $service,
            'packages' => $packages
        ]);
    }

    /**
     * API: Get service categories
     */
    public function apiCategories(): void
    {
        $this->validateRequest();

        $categories = $this->serviceModel->getCategories();

        $this->json(['categories' => $categories]);
    }

    /**
     * API: Get popular services
     */
    public function apiPopular(): void
    {
        $this->validateRequest();

        $limit = min((int)($this->getParam('limit') ?? 5), 20);
        $services = $this->serviceModel->getPopular($limit);

        $this->json(['services' => $services]);
    }

    /**
     * API: Search services
     */
    public function apiSearch(): void
    {
        $this->validateRequest();

        $query = $this->getParam('q');
        if (!$query) {
            $this->json(['error' => 'Search query is required'], 400);
            return;
        }

        $limit = min((int)($this->getParam('limit') ?? 10), 50);
        $offset = (int)($this->getParam('offset') ?? 0);

        $services = $this->serviceModel->search($query, $limit, $offset);
        $total = $this->serviceModel->getSearchCount($query);

        $this->json([
            'services' => $services,
            'total' => $total,
            'query' => $query
        ]);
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