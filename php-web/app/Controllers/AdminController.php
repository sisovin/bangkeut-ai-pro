<?php

namespace App\Controllers;

use PDO;

/**
 * Admin Controller
 * Handles administrative functionality
 */
class AdminController extends BaseController
{
    public function __construct(PDO $db)
    {
        parent::__construct($db);
    }

    /**
     * Display admin dashboard
     */
    public function index(): void
    {
        // Require authentication and admin role
        $this->requireAuth();

        $user = $this->getCurrentUser();
        if ($user['role'] !== 'admin') {
            $this->renderError(403, 'Access denied. Admin privileges required.');
            return;
        }

        $this->render('admin/index', [
            'pageTitle' => 'Admin Dashboard',
            'user' => $user
        ]);
    }

    /**
     * Display services management
     */
    public function services(): void
    {
        // Require authentication and admin role
        $this->requireAuth();

        $user = $this->getCurrentUser();
        if ($user['role'] !== 'admin') {
            $this->renderError(403, 'Access denied. Admin privileges required.');
            return;
        }

        $this->render('admin/services', [
            'pageTitle' => 'Manage Services',
            'user' => $user
        ]);
    }
}