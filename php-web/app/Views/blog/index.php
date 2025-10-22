<!-- Blog Index Page -->
<div class="container mx-auto px-4 py-8">
    <div class="text-center mb-12">
        <h1 class="text-4xl font-bold mb-4">AI Insights & Updates</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">Stay informed with the latest trends, insights, and breakthroughs in artificial intelligence and machine learning.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-3">
            <!-- Search -->
            <div class="mb-8">
                <form action="/blog/search" method="GET" class="max-w-md">
                    <div class="relative">
                        <input type="text" name="q" placeholder="Search articles..." class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="<?= htmlspecialchars($searchQuery ?? '') ?>">
                        <button type="submit" class="absolute right-2 top-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                </form>
            </div>

            <!-- Category Filter -->
            <div class="mb-8">
                <div class="flex flex-wrap gap-2">
                    <a href="/blog" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition <?= !$currentCategory ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-700' ?>">
                        All Posts
                    </a>
                    <?php foreach ($categories as $category): ?>
                        <a href="/blog?category=<?= urlencode($category['category']) ?>" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition <?= $currentCategory === $category['category'] ? 'bg-blue-600 text-white border-blue-600' : 'text-gray-700' ?>">
                            <?= htmlspecialchars($category['category']) ?> (<?= $category['count'] ?>)
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Blog Posts -->
            <div class="space-y-8">
                <?php foreach ($posts as $post): ?>
                    <article class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                        <?php if (!empty($post['featured_image'])): ?>
                            <img src="<?= htmlspecialchars($post['featured_image']) ?>" alt="<?= htmlspecialchars($post['title']) ?>" class="w-full h-64 object-cover">
                        <?php endif; ?>

                        <div class="p-6">
                            <div class="flex items-center gap-4 mb-3">
                                <span class="text-sm text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded">
                                    <?= htmlspecialchars($post['category']) ?>
                                </span>
                                <time class="text-sm text-gray-500" datetime="<?= $post['published_at'] ?>">
                                    <?= date('M j, Y', strtotime($post['published_at'])) ?>
                                </time>
                            </div>

                            <h2 class="text-2xl font-bold mb-3">
                                <a href="/blog/<?= htmlspecialchars($post['slug']) ?>" class="text-gray-900 hover:text-blue-600 transition">
                                    <?= htmlspecialchars($post['title']) ?>
                                </a>
                            </h2>

                            <?php if (!empty($post['excerpt'])): ?>
                                <p class="text-gray-600 mb-4">
                                    <?= htmlspecialchars($post['excerpt']) ?>
                                </p>
                            <?php endif; ?>

                            <a href="/blog/<?= htmlspecialchars($post['slug']) ?>" class="text-blue-600 hover:text-blue-800 font-medium">
                                Read More →
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>

            <!-- Pagination -->
            <?php if ($totalPages > 1): ?>
                <div class="flex justify-center mt-12">
                    <nav class="flex items-center space-x-2">
                        <?php if ($currentPage > 1): ?>
                            <a href="?page=<?= $currentPage - 1 ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?>" class="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition">
                                <i class="fas fa-chevron-left"></i>
                            </a>
                        <?php endif; ?>

                        <?php for ($i = max(1, $currentPage - 2); $i <= min($totalPages, $currentPage + 2); $i++): ?>
                            <a href="?page=<?= $i ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?>" class="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition <?= $i === $currentPage ? 'bg-blue-600 text-white border-blue-600' : '' ?>">
                                <?= $i ?>
                            </a>
                        <?php endfor; ?>

                        <?php if ($currentPage < $totalPages): ?>
                            <a href="?page=<?= $currentPage + 1 ?><?= $currentCategory ? '&category=' . urlencode($currentCategory) : '' ?>" class="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 transition">
                                <i class="fas fa-chevron-right"></i>
                            </a>
                        <?php endif; ?>
                    </nav>
                </div>
            <?php endif; ?>

            <!-- No Results -->
            <?php if (empty($posts)): ?>
                <div class="text-center py-12">
                    <i class="fas fa-newspaper text-gray-400 text-6xl mb-4"></i>
                    <h3 class="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
                    <p class="text-gray-500 mb-4">Try adjusting your search or browse all articles.</p>
                    <a href="/blog" class="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">View All Articles</a>
                </div>
            <?php endif; ?>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
            <!-- Recent Posts -->
            <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h3 class="text-lg font-semibold mb-4">Recent Posts</h3>
                <div class="space-y-4">
                    <?php foreach ($recentPosts as $post): ?>
                        <div>
                            <h4 class="font-medium mb-1">
                                <a href="/blog/<?= htmlspecialchars($post['slug']) ?>" class="text-gray-900 hover:text-blue-600 transition line-clamp-2">
                                    <?= htmlspecialchars($post['title']) ?>
                                </a>
                            </h4>
                            <time class="text-sm text-gray-500" datetime="<?= $post['published_at'] ?>">
                                <?= date('M j, Y', strtotime($post['published_at'])) ?>
                            </time>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Categories -->
            <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h3 class="text-lg font-semibold mb-4">Categories</h3>
                <div class="space-y-2">
                    <?php foreach ($categories as $category): ?>
                        <a href="/blog?category=<?= urlencode($category['category']) ?>" class="block text-gray-700 hover:text-blue-600 transition">
                            <?= htmlspecialchars($category['category']) ?> (<?= $category['count'] ?>)
                        </a>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Newsletter Signup -->
            <div class="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg shadow-lg p-6">
                <h3 class="text-lg font-semibold mb-2">Stay Updated</h3>
                <p class="text-blue-100 mb-4">Get the latest AI insights delivered to your inbox.</p>
                <form class="space-y-3">
                    <input type="email" placeholder="Enter your email" class="w-full px-3 py-2 rounded text-gray-900" required>
                    <button type="submit" class="w-full bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition">
                        Subscribe
                    </button>
                </form>
            </div>
        </div>
    </div>
</div>