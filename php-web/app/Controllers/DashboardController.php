<?php

namespace App\Controllers;

use PDO;

/**
 * Dashboard Controller
 * Handles user dashboard functionality
 */
class DashboardController extends BaseController
{
    public function __construct(PDO $db)
    {
        parent::__construct($db);
    }

    /**
     * Display user dashboard
     */
    public function index(): void
    {
        // Require authentication
        $this->requireAuth();

        $user = $this->getCurrentUser();

        $this->render('dashboard/index', [
            'pageTitle' => 'Dashboard',
            'user' => $user
        ]);
    }
}