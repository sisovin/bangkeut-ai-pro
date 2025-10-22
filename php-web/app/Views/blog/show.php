<!-- Blog Post Detail Page -->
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

    <!-- Article Content -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article class="bg-white rounded-lg shadow-sm overflow-hidden">
            <!-- Article Header -->
            <div class="px-6 py-8 sm:px-8">
                <div class="flex items-center text-sm text-gray-500 mb-4">
                    <time datetime="<?= htmlspecialchars($post['published_at'] ?? '') ?>">
                        <?= htmlspecialchars($post['published_at_formatted'] ?? '') ?>
                    </time>
                    <span class="mx-2">•</span>
                    <span><?= htmlspecialchars($post['author_name'] ?? 'Bangkeut AI Pro') ?></span>
                    <?php if (isset($post['category'])): ?>
                        <span class="mx-2">•</span>
                        <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                            <?= htmlspecialchars($post['category']) ?>
                        </span>
                    <?php endif; ?>
                </div>

                <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                    <?= htmlspecialchars($post['title'] ?? '') ?>
                </h1>

                <?php if (isset($post['excerpt'])): ?>
                    <p class="text-xl text-gray-600 mb-8">
                        <?= htmlspecialchars($post['excerpt']) ?>
                    </p>
                <?php endif; ?>

                <?php if (isset($post['featured_image'])): ?>
                    <div class="mb-8">
                        <img src="<?= htmlspecialchars($post['featured_image']) ?>" alt="<?= htmlspecialchars($post['title'] ?? '') ?>" class="w-full h-64 sm:h-96 object-cover rounded-lg">
                    </div>
                <?php endif; ?>
            </div>

            <!-- Article Body -->
            <div class="px-6 pb-8 sm:px-8">
                <div class="prose prose-lg max-w-none">
                    <?= $post['content'] ?? '<p>Content not available.</p>' ?>
                </div>

                <!-- Tags -->
                <?php if (isset($post['tags']) && is_array($post['tags'])): ?>
                    <div class="mt-8 pt-8 border-t border-gray-200">
                        <h3 class="text-sm font-medium text-gray-500 mb-3">Tags</h3>
                        <div class="flex flex-wrap gap-2">
                            <?php foreach ($post['tags'] as $tag): ?>
                                <a href="/blog/tag/<?= htmlspecialchars(urlencode($tag)) ?>" class="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition">
                                    <?= htmlspecialchars($tag) ?>
                                </a>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>
            </div>
        </article>

        <!-- Related Posts -->
        <?php if (isset($relatedPosts) && !empty($relatedPosts)): ?>
            <div class="mt-12">
                <h2 class="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <?php foreach ($relatedPosts as $relatedPost): ?>
                        <article class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                            <?php if (isset($relatedPost['featured_image'])): ?>
                                <img src="<?= htmlspecialchars($relatedPost['featured_image']) ?>" alt="<?= htmlspecialchars($relatedPost['title']) ?>" class="w-full h-48 object-cover">
                            <?php endif; ?>
                            <div class="p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-2">
                                    <a href="/blog/<?= htmlspecialchars($relatedPost['slug']) ?>" class="hover:text-blue-600">
                                        <?= htmlspecialchars($relatedPost['title']) ?>
                                    </a>
                                </h3>
                                <p class="text-gray-600 text-sm mb-4">
                                    <?= htmlspecialchars(substr($relatedPost['excerpt'] ?? '', 0, 100)) ?>...
                                </p>
                                <div class="flex items-center text-sm text-gray-500">
                                    <time datetime="<?= htmlspecialchars($relatedPost['published_at']) ?>">
                                        <?= htmlspecialchars($relatedPost['published_at_formatted']) ?>
                                    </time>
                                </div>
                            </div>
                        </article>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>

        <!-- Back to Blog -->
        <div class="mt-12 text-center">
            <a href="/blog" class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <i class="fas fa-arrow-left mr-2"></i>
                Back to Blog
            </a>
        </div>
    </div>
</div>