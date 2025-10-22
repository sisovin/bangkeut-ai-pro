<?php
use App\Components\Button;
use App\Components\Card;
?>

<!-- Services Index Page -->
<section id="services" class="py-20 bg-background">
    <div class="container mx-auto px-4">
        <!-- Header -->
        <div class="text-center mb-16">
            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <i class="fas fa-star text-yellow-500"></i>
                Our AI Services
            </span>
            <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Powerful AI Solutions for{" "}
                <span class="gradient-text">Every Need</span>
            </h1>
            <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
                Access cutting-edge AI technologies through our comprehensive suite of services.
                From conversational AI to video generation, we provide the tools you need to innovate.
            </p>
        </div>

        <!-- Service Categories Tabs -->
        <div class="flex flex-wrap justify-center gap-2 mb-12">
            <a href="/services" class="px-4 py-2 rounded-full border transition-colors <?= !$currentCategory ? 'bg-primary text-primary-foreground border-primary' : 'border-input hover:bg-accent hover:text-accent-foreground' ?>">
                All Services
            </a>
            <?php
            $tabCategories = ['chat' => 'Chat & Text', 'voice' => 'Voice AI', 'video' => 'Video AI', 'labs' => 'Labs'];
            foreach ($tabCategories as $key => $label):
            ?>
                <a href="/services?category=<?= urlencode($key) ?>" class="px-4 py-2 rounded-full border transition-colors <?= $currentCategory === $key ? 'bg-primary text-primary-foreground border-primary' : 'border-input hover:bg-accent hover:text-accent-foreground' ?>">
                    <?= htmlspecialchars($label) ?>
                </a>
            <?php endforeach; ?>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <?php foreach ($services as $service): ?>
                <?php
                // Map categories to icons
                $categoryIcons = [
                    'chat' => 'fas fa-comments',
                    'voice' => 'fas fa-microphone',
                    'video' => 'fas fa-video',
                    'labs' => 'fas fa-flask',
                    'api' => 'fas fa-code',
                    'enterprise' => 'fas fa-building'
                ];
                $iconClass = $categoryIcons[$service['category']] ?? 'fas fa-robot';

                // Get features array
                $features = json_decode($service['features'] ?? '[]', true) ?: [];
                $displayFeatures = array_slice($features, 0, 3);
                $remainingCount = count($features) - 3;

                $cardContent = '';

                // Card header with icon and title
                $cardContent .= '<div class="flex items-start justify-between mb-4">';
                $cardContent .= '<div class="flex items-center gap-3">';
                $cardContent .= '<div class="p-2 bg-primary/10 rounded-lg text-primary">';
                $cardContent .= '<i class="' . $iconClass . ' text-xl"></i>';
                $cardContent .= '</div>';
                $cardContent .= '<h3 class="text-xl font-semibold">' . htmlspecialchars($service['name']) . '</h3>';
                $cardContent .= '</div>';

                // Popular badge
                if ($service['is_popular'] ?? false) {
                    $cardContent .= '<span class="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">';
                    $cardContent .= '<i class="fas fa-star mr-1"></i>Popular';
                    $cardContent .= '</span>';
                }
                $cardContent .= '</div>';

                // Description
                $cardContent .= '<p class="text-muted-foreground mb-6">' . htmlspecialchars($service['description']) . '</p>';

                // Features list
                if (!empty($displayFeatures)) {
                    $cardContent .= '<ul class="space-y-3 mb-6">';
                    foreach ($displayFeatures as $feature) {
                        $cardContent .= '<li class="flex items-center gap-2 text-sm">';
                        $cardContent .= '<i class="fas fa-check text-green-500"></i>';
                        $cardContent .= '<span>' . htmlspecialchars($feature) . '</span>';
                        $cardContent .= '</li>';
                    }
                    if ($remainingCount > 0) {
                        $cardContent .= '<li class="text-sm text-muted-foreground">+' . $remainingCount . ' more features</li>';
                    }
                    $cardContent .= '</ul>';
                }

                // Price
                if (!empty($service['price'])) {
                    $cardContent .= '<div class="mb-4">';
                    $cardContent .= '<span class="text-lg font-semibold">$' . number_format($service['price'], 2) . '</span>';
                    $cardContent .= '</div>';
                }

                // Button
                $cardContent .= '<a href="/services/' . htmlspecialchars($service['slug']) . '" class="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium text-center block">';
                $cardContent .= 'Explore Service <i class="fas fa-arrow-right ml-2"></i>';
                $cardContent .= '</a>';

                $cardClasses = 'group relative overflow-hidden transition-all duration-300 hover:shadow-lg';
                if ($service['is_popular'] ?? false) {
                    $cardClasses .= ' border-primary/20 ring-1 ring-primary/10';
                }

                echo Card::render($cardContent, ['class' => $cardClasses]);
                ?>
            <?php endforeach; ?>
        </div>

        <!-- Features Section -->
        <div class="bg-muted/50 rounded-3xl p-8 md:p-12 mb-16">
            <div class="text-center mb-12">
                <h2 class="text-2xl md:text-3xl font-bold mb-4">
                    Why Choose Our AI Services?
                </h2>
                <p class="text-muted-foreground max-w-2xl mx-auto">
                    We combine cutting-edge technology with user-friendly interfaces to deliver
                    exceptional AI experiences.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div class="text-center group">
                    <div class="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
                        <i class="fas fa-clock text-xl"></i>
                    </div>
                    <h3 class="font-semibold mb-2">99.9% Uptime</h3>
                    <p class="text-sm text-muted-foreground">Reliable service with guaranteed availability for your critical applications.</p>
                </div>

                <div class="text-center group">
                    <div class="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
                        <i class="fas fa-users text-xl"></i>
                    </div>
                    <h3 class="font-semibold mb-2">Global Scale</h3>
                    <p class="text-sm text-muted-foreground">Serve users worldwide with our distributed infrastructure and low-latency networks.</p>
                </div>

                <div class="text-center group">
                    <div class="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
                        <i class="fas fa-shield-alt text-xl"></i>
                    </div>
                    <h3 class="font-semibold mb-2">Enterprise Security</h3>
                    <p class="text-sm text-muted-foreground">Bank-level security with encryption, compliance, and privacy protections.</p>
                </div>

                <div class="text-center group">
                    <div class="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
                        <i class="fas fa-check text-xl"></i>
                    </div>
                    <h3 class="font-semibold mb-2">Easy Integration</h3>
                    <p class="text-sm text-muted-foreground">Simple APIs and comprehensive documentation for quick implementation.</p>
                </div>
            </div>
        </div>

        <!-- CTA Section -->
        <div class="text-center">
            <div class="gradient-bg rounded-3xl p-8 md:p-12 text-white">
                <h2 class="text-2xl md:text-3xl font-bold mb-4">
                    Ready to Transform Your Workflow?
                </h2>
                <p class="text-blue-100 mb-8 max-w-2xl mx-auto">
                    Join thousands of developers and businesses already using BangkeutAIPro
                    to accelerate their AI projects.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="/register" class="bg-white text-blue-600 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors font-medium">
                        Get Started Free <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                    <a href="/demo" class="border-2 border-white text-white px-6 py-3 rounded-md hover:bg-white/10 transition-colors font-medium">
                        <i class="fas fa-play mr-2"></i> Watch Demo
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Legacy Search and Pagination (hidden but functional for backward compatibility) -->
<div class="hidden">
    <!-- Search and Filter -->
    <div class="mb-8">
        <div class="flex flex-col md:flex-row gap-4 mb-6">
            <form action="/services" method="GET" class="flex-1">
                <div class="relative">
                    <input type="text" name="search" value="<?= htmlspecialchars($searchQuery ?? '') ?>" placeholder="Search services..." class="w-full px-4 py-3 border border-input bg-background rounded-md focus:ring-2 focus:ring-ring focus:border-transparent">
                    <button type="submit" class="absolute right-2 top-2 bg-primary text-primary-foreground px-4 py-1 rounded hover:bg-primary/90 transition">
                        <i class="fas fa-search"></i>
                    </button>
                </div>
            </form>

            <div class="flex gap-2">
                <a href="/services" class="px-4 py-3 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition <?= !$currentCategory ? 'bg-primary text-primary-foreground' : 'text-foreground' ?>">
                    All
                </a>
                <?php foreach ($categories as $category): ?>
                    <a href="/services?category=<?= urlencode($category['category']) ?>" class="px-4 py-3 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition <?= $currentCategory === $category['category'] ? 'bg-primary text-primary-foreground' : 'text-foreground' ?>">
                        <?= htmlspecialchars($category['category']) ?> (<?= $category['count'] ?>)
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- Pagination -->
    <?php if ($totalPages > 1): ?>
        <div class="flex justify-center">
            <nav class="flex items-center space-x-2">
                <?php if ($currentPage > 1): ?>
                    <a href="?page=<?= $currentPage - 1 ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?><?= $searchQuery ? '&search=' . urlencode($searchQuery) : '' ?>" class="px-3 py-2 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition">
                        <i class="fas fa-chevron-left"></i>
                    </a>
                <?php endif; ?>

                <?php for ($i = max(1, $currentPage - 2); $i <= min($totalPages, $currentPage + 2); $i++): ?>
                    <a href="?page=<?= $i ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?><?= $searchQuery ? '&search=' . urlencode($searchQuery) : '' ?>" class="px-3 py-2 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition <?= $i === $currentPage ? 'bg-primary text-primary-foreground' : '' ?>">
                        <?= $i ?>
                    </a>
                <?php endfor; ?>

                <?php if ($currentPage < $totalPages): ?>
                    <a href="?page=<?= $currentPage + 1 ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?><?= $searchQuery ? '&search=' . urlencode($searchQuery) : '' ?>" class="px-3 py-2 border border-input rounded-md hover:bg-accent hover:text-accent-foreground transition">
                        <i class="fas fa-chevron-right"></i>
                    </a>
                <?php endif; ?>
            </nav>
        </div>
    <?php endif; ?>

    <!-- No Results -->
    <?php if (empty($services)): ?>
        <div class="text-center py-12">
            <i class="fas fa-search text-muted-foreground text-6xl mb-4"></i>
            <h3 class="text-xl font-semibold text-muted-foreground mb-2">No services found</h3>
            <p class="text-muted-foreground mb-4">Try adjusting your search criteria or browse all services.</p>
            <?= Button::primary('View All Services', '/services') ?>
        </div>
    <?php endif; ?>
</div>