<!-- 500 Internal Server Error Page -->
<div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 text-center">
        <div>
            <div class="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-red-100">
                <i class="fas fa-exclamation-triangle text-red-600 text-4xl"></i>
            </div>
            <h1 class="mt-6 text-6xl font-bold text-gray-900">500</h1>
            <h2 class="mt-2 text-3xl font-bold text-gray-900">Internal Server Error</h2>
            <p class="mt-4 text-lg text-gray-600">
                Something went wrong on our end. We're working to fix this issue.
            </p>
        </div>

        <div class="space-y-4">
            <button onclick="window.location.reload()" class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Try Again
            </button>
            <a href="/" class="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Go to Homepage
            </a>
        </div>

        <div class="text-sm text-gray-500">
            <p>Error ID: <span id="error-id"><?= htmlspecialchars($errorId ?? 'Unknown') ?></span></p>
            <p>If this problem persists, please contact our support team.</p>
        </div>
    </div>
</div>