<?php

namespace App\Controllers;

use PDO;

/**
 * Home Controller
 * Handles the home page and general site functionality
 */
class HomeController extends BaseController
{
    public function __construct(PDO $db)
    {
        parent::__construct($db);
    }

    /**
     * Display home page
     */
    public function index(): void
    {
        $this->render('home/index', [
            'pageTitle' => 'Welcome to Bangkeut AI Pro',
            'pageDescription' => 'Advanced AI solutions for modern businesses'
        ]);
    }
}