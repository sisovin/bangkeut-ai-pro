<?php

namespace App\Components;

class Button
{
    public static function render(string $text, string $href = '#', array $attributes = []): string
    {
        $variant = $attributes['variant'] ?? 'primary';
        $size = $attributes['size'] ?? 'default';
        $class = $attributes['class'] ?? '';

        // Base classes
        $baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

        // Size classes
        $sizeClasses = [
            'sm' => 'h-9 px-3 text-sm',
            'default' => 'h-10 px-4 py-2',
            'lg' => 'h-11 px-8 text-lg',
        ];

        // Variant classes
        $variantClasses = [
            'primary' => 'bg-primary text-primary-foreground hover:bg-primary/90',
            'secondary' => 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
            'outline' => 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
            'ghost' => 'hover:bg-accent hover:text-accent-foreground',
            'link' => 'underline-offset-4 hover:underline text-primary',
        ];

        $classes = $baseClasses . ' ' . ($sizeClasses[$size] ?? $sizeClasses['default']) . ' ' . ($variantClasses[$variant] ?? $variantClasses['primary']) . ' ' . $class;

        // Remove variant and size from attributes
        unset($attributes['variant'], $attributes['size'], $attributes['class']);

        // Build attributes string
        $attrString = '';
        foreach ($attributes as $key => $value) {
            $attrString .= ' ' . htmlspecialchars($key) . '="' . htmlspecialchars($value) . '"';
        }

        return '<a href="' . htmlspecialchars($href) . '" class="' . htmlspecialchars($classes) . '"' . $attrString . '>' . htmlspecialchars($text) . '</a>';
    }

    public static function primary(string $text, string $href = '#', array $attributes = []): string
    {
        $attributes['variant'] = 'primary';
        return self::render($text, $href, $attributes);
    }

    public static function secondary(string $text, string $href = '#', array $attributes = []): string
    {
        $attributes['variant'] = 'secondary';
        return self::render($text, $href, $attributes);
    }

    public static function outline(string $text, string $href = '#', array $attributes = []): string
    {
        $attributes['variant'] = 'outline';
        return self::render($text, $href, $attributes);
    }

    public static function ghost(string $text, string $href = '#', array $attributes = []): string
    {
        $attributes['variant'] = 'ghost';
        return self::render($text, $href, $attributes);
    }

    public static function link(string $text, string $href = '#', array $attributes = []): string
    {
        $attributes['variant'] = 'link';
        return self::render($text, $href, $attributes);
    }
}