<?php

namespace App\Components;

class Card
{
    public static function render(string $content, array $attributes = []): string
    {
        $class = $attributes['class'] ?? '';

        // Base classes
        $baseClasses = 'rounded-lg border bg-card text-card-foreground shadow-sm';

        $classes = $baseClasses . ' ' . $class;

        // Remove class from attributes
        unset($attributes['class']);

        // Build attributes string
        $attrString = '';
        foreach ($attributes as $key => $value) {
            $attrString .= ' ' . htmlspecialchars($key) . '="' . htmlspecialchars($value) . '"';
        }

        return '<div class="' . htmlspecialchars($classes) . '"' . $attrString . '>' . $content . '</div>';
    }

    public static function withHeader(string $title, string $content, string $description = '', array $attributes = []): string
    {
        $header = '<div class="flex flex-col space-y-1.5 p-6">';
        $header .= '<h3 class="text-2xl font-semibold leading-none tracking-tight">' . htmlspecialchars($title) . '</h3>';
        if ($description) {
            $header .= '<p class="text-sm text-muted-foreground">' . htmlspecialchars($description) . '</p>';
        }
        $header .= '</div>';

        $body = '<div class="p-6 pt-0">' . $content . '</div>';

        return self::render($header . $body, $attributes);
    }

    public static function simple(string $content, array $attributes = []): string
    {
        return self::render('<div class="p-6">' . $content . '</div>', $attributes);
    }
}