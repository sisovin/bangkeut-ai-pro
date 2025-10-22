<!-- Dashboard Index Page -->
<div class="container mx-auto px-4 py-8">
    <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Welcome back, <?= htmlspecialchars($user['name']) ?>!</h1>
        <p class="text-gray-600">Manage your account and access your AI services.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Account Overview -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center mb-4">
                <div class="bg-blue-100 p-3 rounded-lg mr-4">
                    <i class="fas fa-user text-blue-600 text-xl"></i>
                </div>
                <div>
                    <h3 class="text-lg font-semibold">Account Overview</h3>
                    <p class="text-gray-600 text-sm">Manage your profile</p>
                </div>
            </div>
            <div class="space-y-2 text-sm">
                <p><strong>Email:</strong> <?= htmlspecialchars($user['email']) ?></p>
                <p><strong>Role:</strong> <?= htmlspecialchars($user['role']) ?></p>
                <p><strong>Member since:</strong> <?= date('M j, Y', strtotime($user['created_at'] ?? 'now')) ?></p>
            </div>
        </div>

        <!-- Services -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center mb-4">
                <div class="bg-green-100 p-3 rounded-lg mr-4">
                    <i class="fas fa-robot text-green-600 text-xl"></i>
                </div>
                <div>
                    <h3 class="text-lg font-semibold">My Services</h3>
                    <p class="text-gray-600 text-sm">Access your AI services</p>
                </div>
            </div>
            <a href="/services" class="text-blue-600 hover:text-blue-800 font-medium">Browse Services →</a>
        </div>

        <!-- API Keys -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center mb-4">
                <div class="bg-purple-100 p-3 rounded-lg mr-4">
                    <i class="fas fa-key text-purple-600 text-xl"></i>
                </div>
                <div>
                    <h3 class="text-lg font-semibold">API Keys</h3>
                    <p class="text-gray-600 text-sm">Manage your API access</p>
                </div>
            </div>
            <a href="/dashboard/api-keys" class="text-blue-600 hover:text-blue-800 font-medium">Manage Keys →</a>
        </div>
    </div>

    <!-- Recent Activity -->
    <div class="mt-8">
        <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-semibold mb-4">Recent Activity</h3>
            <div class="text-gray-600">
                <p>No recent activity to display.</p>
            </div>
        </div>
    </div>
</div>