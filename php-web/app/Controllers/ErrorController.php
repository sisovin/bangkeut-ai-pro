<?php

namespace App\Controllers;

/**
 * Error Controller
 * Handles error pages and responses
 */
class ErrorController extends BaseController
{
    /**
     * Display 404 error page
     */
    public function notFound(): void
    {
        http_response_code(404);
        $this->render('errors/404', [
            'message' => 'The page you are looking for could not be found.',
            'code' => 404
        ]);
    }

    /**
     * Display 403 error page
     */
    public function forbidden(): void
    {
        http_response_code(403);
        $this->render('errors/403', [
            'message' => 'You do not have permission to access this resource.',
            'code' => 403
        ]);
    }

    /**
     * Display 500 error page
     */
    public function serverError(): void
    {
        http_response_code(500);
        $this->render('errors/500', [
            'message' => 'An internal server error occurred. Please try again later.',
            'code' => 500
        ]);
    }

    /**
     * Display maintenance page
     */
    public function maintenance(): void
    {
        http_response_code(503);
        $this->render('errors/maintenance', [
            'message' => 'The site is currently under maintenance. Please check back later.',
            'code' => 503
        ]);
    }

    /**
     * API error response
     */
    public function apiError(int $code, string $message): void
    {
        $this->json([
            'error' => [
                'code' => $code,
                'message' => $message
            ]
        ], $code);
    }
}