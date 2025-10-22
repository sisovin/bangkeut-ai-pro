<!-- 404 Error Page -->
<div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-md w-full text-center">
        <div class="mb-8">
            <i class="fas fa-exclamation-triangle text-6xl text-yellow-500 mb-4"></i>
            <h1 class="text-6xl font-bold text-gray-900 mb-2">404</h1>
            <h2 class="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
            <p class="text-gray-600 mb-8">
                <?= htmlspecialchars($message ?? 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.') ?>
            </p>
        </div>

        <div class="space-y-4">
            <a href="/" class="block w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Go Home
            </a>
            <a href="/services" class="block w-full border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition">
                Browse Services
            </a>
            <a href="/contact" class="block w-full border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Contact Support
            </a>
        </div>

        <div class="mt-8 text-sm text-gray-500">
            <p>If you believe this is an error, please <a href="/contact" class="text-blue-600 hover:text-blue-800">contact us</a>.</p>
        </div>
    </div>
</div>