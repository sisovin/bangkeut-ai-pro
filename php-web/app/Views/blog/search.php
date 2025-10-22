<!-- Blog Search Results Page -->
<div class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <a href="/" class="text-xl font-bold text-gray-900">Bangkeut AI Pro</a>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <a href="/blog" class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Blog</a>
                    <a href="/services" class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Services</a>
                    <a href="/login" class="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Sign In</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Search Header -->
    <div class="bg-white border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div class="text-center">
                <h1 class="text-3xl font-bold text-gray-900 mb-4">Search Results</h1>
                <p class="text-lg text-gray-600 mb-6">
                    <?= isset($query) ? 'Results for "' . htmlspecialchars($query) . '"' : 'Search our blog' ?>
                </p>

                <!-- Search Form -->
                <form action="/blog/search" method="GET" class="max-w-md mx-auto">
                    <div class="flex">
                        <input type="text" name="q" value="<?= htmlspecialchars($query ?? '') ?>" placeholder="Search articles..."
                               class="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:ring-blue-500 focus:border-blue-500">
                        <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>

    <!-- Search Results -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <?php if (isset($posts) && !empty($posts)): ?>
            <div class="mb-6">
                <p class="text-gray-600">
                    Found <?= count($posts) ?> result<?= count($posts) !== 1 ? 's' : '' ?>
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <?php foreach ($posts as $post): ?>
                    <article class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                        <?php if (isset($post['featured_image'])): ?>
                            <img src="<?= htmlspecialchars($post['featured_image']) ?>" alt="<?= htmlspecialchars($post['title']) ?>" class="w-full h-48 object-cover">
                        <?php endif; ?>
                        <div class="p-6">
                            <div class="flex items-center text-sm text-gray-500 mb-2">
                                <time datetime="<?= htmlspecialchars($post['published_at']) ?>">
                                    <?= htmlspecialchars($post['published_at_formatted']) ?>
                                </time>
                                <?php if (isset($post['category'])): ?>
                                    <span class="mx-2">•</span>
                                    <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                                        <?= htmlspecialchars($post['category']) ?>
                                    </span>
                                <?php endif; ?>
                            </div>

                            <h3 class="text-lg font-semibold text-gray-900 mb-2">
                                <a href="/blog/<?= htmlspecialchars($post['slug']) ?>" class="hover:text-blue-600">
                                    <?= htmlspecialchars($post['title']) ?>
                                </a>
                            </h3>

                            <p class="text-gray-600 text-sm mb-4">
                                <?= htmlspecialchars(substr($post['excerpt'] ?? $post['content'] ?? '', 0, 150)) ?>...
                            </p>

                            <div class="flex items-center text-sm text-gray-500">
                                <span>By <?= htmlspecialchars($post['author_name'] ?? 'Bangkeut AI Pro') ?></span>
                            </div>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>

            <!-- Pagination -->
            <?php if (isset($pagination) && $pagination['total_pages'] > 1): ?>
                <div class="mt-12 flex justify-center">
                    <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                        <?php if ($pagination['current_page'] > 1): ?>
                            <a href="?q=<?= htmlspecialchars($query ?? '') ?>&page=<?= $pagination['current_page'] - 1 ?>" class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <i class="fas fa-chevron-left"></i>
                            </a>
                        <?php endif; ?>

                        <?php for ($i = max(1, $pagination['current_page'] - 2); $i <= min($pagination['total_pages'], $pagination['current_page'] + 2); $i++): ?>
                            <a href="?q=<?= htmlspecialchars($query ?? '') ?>&page=<?= $i ?>" class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium <?= $i === $pagination['current_page'] ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:bg-gray-50' ?>">
                                <?= $i ?>
                            </a>
                        <?php endfor; ?>

                        <?php if ($pagination['current_page'] < $pagination['total_pages']): ?>
                            <a href="?q=<?= htmlspecialchars($query ?? '') ?>&page=<?= $pagination['current_page'] + 1 ?>" class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                                <i class="fas fa-chevron-right"></i>
                            </a>
                        <?php endif; ?>
                    </nav>
                </div>
            <?php endif; ?>

        <?php elseif (isset($query)): ?>
            <!-- No Results -->
            <div class="text-center py-12">
                <div class="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-gray-100 mb-6">
                    <i class="fas fa-search text-gray-400 text-3xl"></i>
                </div>
                <h2 class="text-2xl font-bold text-gray-900 mb-4">No results found</h2>
                <p class="text-gray-600 mb-6">
                    We couldn't find any articles matching "<?= htmlspecialchars($query) ?>".
                </p>
                <div class="space-y-4">
                    <a href="/blog" class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                        Browse All Articles
                    </a>
                    <p class="text-sm text-gray-500">
                        Try adjusting your search terms or browse our categories.
                    </p>
                </div>
            </div>

        <?php else: ?>
            <!-- Initial Search State -->
            <div class="text-center py-12">
                <div class="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-blue-100 mb-6">
                    <i class="fas fa-search text-blue-600 text-3xl"></i>
                </div>
                <h2 class="text-2xl font-bold text-gray-900 mb-4">Search Our Blog</h2>
                <p class="text-gray-600">
                    Enter keywords above to search through our articles about AI, technology, and innovation.
                </p>
            </div>
        <?php endif; ?>
    </div>
</div>