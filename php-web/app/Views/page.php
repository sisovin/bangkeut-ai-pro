<!-- Static Page Content -->
<div class="container mx-auto px-4 py-12">
    <article class="<?= isset($page['featured_image']) ? '' : 'bg-card rounded-lg border shadow-sm overflow-hidden' ?>">
        <!-- Page Header -->
        <div class="px-6 py-8 sm:px-8">
            <h1 class="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                <?= htmlspecialchars($page['title'] ?? 'Page Title') ?>
            </h1>

            <?php if (isset($page['subtitle'])): ?>
                <p class="text-xl text-muted-foreground mb-8">
                    <?= htmlspecialchars($page['subtitle']) ?>
                </p>
            <?php endif; ?>

            <?php if (isset($page['featured_image'])): ?>
                <div class="mb-8">
                    <img src="<?= htmlspecialchars($page['featured_image']) ?>" alt="<?= htmlspecialchars($page['title'] ?? '') ?>" class="w-full h-64 sm:h-96 object-cover rounded-lg">
                </div>
            <?php endif; ?>
        </div>

        <!-- Page Body -->
        <div class="px-6 pb-8 sm:px-8">
            <div class="prose prose-lg max-w-none text-foreground">
                <?= $page['content'] ?? '<p>Content not available.</p>' ?>
            </div>
        </div>
    </article>
</div>

                <!-- Last Updated -->
                <?php if (isset($page['updated_at'])): ?>
                    <div class="mt-8 pt-8 border-t border-gray-200">
                        <p class="text-sm text-gray-500">
                            Last updated: <?= htmlspecialchars($page['updated_at_formatted'] ?? $page['updated_at']) ?>
                        </p>
                    </div>
                <?php endif; ?>
            </div>
        </article>

        <!-- Related Links -->
        <?php if (isset($relatedPages) && !empty($relatedPages)): ?>
            <div class="mt-12">
                <h2 class="text-2xl font-bold text-foreground mb-6">Related Pages</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <?php foreach ($relatedPages as $relatedPage): ?>
                        <div class="bg-card rounded-lg border shadow-sm p-6 hover:shadow-md transition">
                            <h3 class="text-lg font-semibold text-card-foreground mb-2">
                                <a href="/page/<?= htmlspecialchars($relatedPage['slug']) ?>" class="hover:text-primary">
                                    <?= htmlspecialchars($relatedPage['title']) ?>
                                </a>
                            </h3>
                            <p class="text-muted-foreground text-sm">
                                <?= htmlspecialchars(substr($relatedPage['excerpt'] ?? '', 0, 100)) ?>...
                            </p>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>
    </div>