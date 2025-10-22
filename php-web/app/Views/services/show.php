<!-- Service Show Page -->
<div class="container mx-auto px-4 py-8">
    <!-- Service Header -->
    <div class="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <?php if (!empty($service['image_url'])): ?>
            <div class="h-64 bg-cover bg-center" style="background-image: url('<?= htmlspecialchars($service['image_url']) ?>')"></div>
        <?php else: ?>
            <div class="h-64 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <i class="fas fa-robot text-white text-6xl"></i>
            </div>
        <?php endif; ?>

        <div class="p-8">
            <div class="flex items-center gap-4 mb-4">
                <span class="text-sm text-blue-600 font-medium bg-blue-100 px-3 py-1 rounded">
                    <?= htmlspecialchars($service['category']) ?>
                </span>
                <?php if ($service['is_popular']): ?>
                    <span class="text-sm text-orange-600 font-medium flex items-center gap-1">
                        <i class="fas fa-star"></i> Popular Service
                    </span>
                <?php endif; ?>
                <?php if ($service['is_featured']): ?>
                    <span class="text-sm text-purple-600 font-medium flex items-center gap-1">
                        <i class="fas fa-crown"></i> Featured
                    </span>
                <?php endif; ?>
            </div>

            <h1 class="text-4xl font-bold mb-4"><?= htmlspecialchars($service['name']) ?></h1>

            <div class="flex items-center gap-6 mb-6">
                <div class="text-3xl font-bold text-blue-600">
                    $<?= number_format($service['price'], 2) ?>
                </div>
                <div class="flex items-center gap-2">
                    <div class="flex text-yellow-400">
                        <?php for ($i = 1; $i <= 5; $i++): ?>
                            <i class="fas fa-star <?= $i <= ($service['rating'] ?? 5) ? 'text-yellow-400' : 'text-gray-300' ?>"></i>
                        <?php endfor; ?>
                    </div>
                    <span class="text-gray-600">(<?= $service['review_count'] ?? 0 ?> reviews)</span>
                </div>
            </div>

            <p class="text-gray-600 text-lg mb-6">
                <?= htmlspecialchars($service['description']) ?>
            </p>

            <div class="flex gap-4">
                <button class="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Get Started
                </button>
                <button class="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition">
                    Contact Sales
                </button>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
            <!-- Service Details -->
            <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h2 class="text-2xl font-bold mb-6">Service Details</h2>

                <?php if (!empty($service['long_description'])): ?>
                    <div class="prose max-w-none mb-6">
                        <?= nl2br(htmlspecialchars($service['long_description'])) ?>
                    </div>
                <?php endif; ?>

                <!-- Features -->
                <?php if (!empty($service['features'])): ?>
                    <h3 class="text-xl font-semibold mb-4">Key Features</h3>
                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                        <?php foreach (explode("\n", $service['features']) as $feature): ?>
                            <?php if (trim($feature)): ?>
                                <li class="flex items-center gap-2">
                                    <i class="fas fa-check text-green-500"></i>
                                    <span><?= htmlspecialchars(trim($feature)) ?></span>
                                </li>
                            <?php endif; ?>
                        <?php endforeach; ?>
                    </ul>
                <?php endif; ?>

                <!-- Technical Specs -->
                <?php if (!empty($service['technical_specs'])): ?>
                    <h3 class="text-xl font-semibold mb-4">Technical Specifications</h3>
                    <div class="bg-gray-50 rounded-lg p-4">
                        <pre class="text-sm text-gray-700 whitespace-pre-wrap"><?= htmlspecialchars($service['technical_specs']) ?></pre>
                    </div>
                <?php endif; ?>
            </div>

            <!-- Packages -->
            <?php if (!empty($packages)): ?>
                <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
                    <h2 class="text-2xl font-bold mb-6">Available Packages</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <?php foreach ($packages as $package): ?>
                            <div class="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition">
                                <h3 class="text-xl font-semibold mb-2"><?= htmlspecialchars($package['name']) ?></h3>
                                <p class="text-gray-600 mb-4"><?= htmlspecialchars($package['description']) ?></p>
                                <div class="text-2xl font-bold text-blue-600 mb-4">
                                    $<?= number_format($package['price'], 2) ?>
                                </div>
                                <button class="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                                    Select Package
                                </button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endif; ?>

            <!-- Reviews -->
            <div class="bg-white rounded-lg shadow-lg p-8">
                <h2 class="text-2xl font-bold mb-6">Customer Reviews</h2>

                <?php if (!empty($service['reviews'])): ?>
                    <div class="space-y-6">
                        <?php foreach ($service['reviews'] as $review): ?>
                            <div class="border-b border-gray-200 pb-6 last:border-b-0">
                                <div class="flex items-center gap-4 mb-3">
                                    <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                        <span class="text-blue-600 font-semibold">
                                            <?= strtoupper(substr($review['author_name'], 0, 1)) ?>
                                        </span>
                                    </div>
                                    <div>
                                        <div class="font-semibold"><?= htmlspecialchars($review['author_name']) ?></div>
                                        <div class="flex items-center gap-2">
                                            <div class="flex text-yellow-400">
                                                <?php for ($i = 1; $i <= 5; $i++): ?>
                                                    <i class="fas fa-star <?= $i <= $review['rating'] ? 'text-yellow-400' : 'text-gray-300' ?>"></i>
                                                <?php endfor; ?>
                                            </div>
                                            <time class="text-sm text-gray-500" datetime="<?= $review['created_at'] ?>">
                                                <?= date('M j, Y', strtotime($review['created_at'])) ?>
                                            </time>
                                        </div>
                                    </div>
                                </div>
                                <p class="text-gray-700"><?= htmlspecialchars($review['comment']) ?></p>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php else: ?>
                    <p class="text-gray-500 text-center py-8">No reviews yet. Be the first to share your experience!</p>
                <?php endif; ?>
            </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
            <!-- Related Services -->
            <?php if (!empty($relatedServices)): ?>
                <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                    <h3 class="text-lg font-semibold mb-4">Related Services</h3>
                    <div class="space-y-4">
                        <?php foreach ($relatedServices as $related): ?>
                            <div class="border-b border-gray-200 pb-4 last:border-b-0">
                                <h4 class="font-medium mb-2">
                                    <a href="/services/<?= htmlspecialchars($related['slug']) ?>" class="text-gray-900 hover:text-blue-600 transition">
                                        <?= htmlspecialchars($related['name']) ?>
                                    </a>
                                </h4>
                                <p class="text-gray-600 text-sm line-clamp-2">
                                    <?= htmlspecialchars($related['description']) ?>
                                </p>
                                <div class="text-blue-600 font-semibold mt-2">
                                    $<?= number_format($related['price'], 2) ?>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endif; ?>

            <!-- Service Stats -->
            <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
                <h3 class="text-lg font-semibold mb-4">Service Statistics</h3>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Active Users</span>
                        <span class="font-semibold"><?= number_format($service['active_users'] ?? 0) ?></span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Success Rate</span>
                        <span class="font-semibold"><?= $service['success_rate'] ?? 0 ?>%</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Avg. Response Time</span>
                        <span class="font-semibold"><?= $service['avg_response_time'] ?? 'N/A' ?></span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Uptime</span>
                        <span class="font-semibold text-green-600">99.9%</span>
                    </div>
                </div>
            </div>

            <!-- Support -->
            <div class="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-lg shadow-lg p-6">
                <h3 class="text-lg font-semibold mb-2">Need Help?</h3>
                <p class="text-blue-100 mb-4">Our support team is here to assist you with any questions.</p>
                <div class="space-y-3">
                    <a href="/contact" class="block w-full bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition text-center">
                        Contact Support
                    </a>
                    <a href="/docs" class="block w-full border-2 border-white text-white px-4 py-2 rounded font-semibold hover:bg-white hover:text-blue-600 transition text-center">
                        View Documentation
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>