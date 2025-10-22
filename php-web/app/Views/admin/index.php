<!-- Admin Dashboard Page -->
<div class="container mx-auto px-4 py-8">
    <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p class="text-gray-600">Manage the Bangkeut AI Pro platform.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Users -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-lg font-semibold">Total Users</h3>
                    <p class="text-3xl font-bold text-blue-600">1,234</p>
                </div>
                <div class="bg-blue-100 p-3 rounded-lg">
                    <i class="fas fa-users text-blue-600 text-xl"></i>
                </div>
            </div>
            <a href="/admin/users" class="text-blue-600 hover:text-blue-800 font-medium">Manage Users →</a>
        </div>

        <!-- Services -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-lg font-semibold">Active Services</h3>
                    <p class="text-3xl font-bold text-green-600">56</p>
                </div>
                <div class="bg-green-100 p-3 rounded-lg">
                    <i class="fas fa-robot text-green-600 text-xl"></i>
                </div>
            </div>
            <a href="/admin/services" class="text-blue-600 hover:text-blue-800 font-medium">Manage Services →</a>
        </div>

        <!-- Orders -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-lg font-semibold">Total Orders</h3>
                    <p class="text-3xl font-bold text-purple-600">789</p>
                </div>
                <div class="bg-purple-100 p-3 rounded-lg">
                    <i class="fas fa-shopping-cart text-purple-600 text-xl"></i>
                </div>
            </div>
            <a href="/admin/orders" class="text-blue-600 hover:text-blue-800 font-medium">View Orders →</a>
        </div>

        <!-- Revenue -->
        <div class="bg-white rounded-lg shadow-lg p-6">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-lg font-semibold">Revenue</h3>
                    <p class="text-3xl font-bold text-orange-600">$45,678</p>
                </div>
                <div class="bg-orange-100 p-3 rounded-lg">
                    <i class="fas fa-dollar-sign text-orange-600 text-xl"></i>
                </div>
            </div>
            <a href="/admin/analytics" class="text-blue-600 hover:text-blue-800 font-medium">View Analytics →</a>
        </div>
    </div>

    <!-- Quick Actions -->
    <div class="bg-white rounded-lg shadow-lg p-6">
        <h3 class="text-xl font-semibold mb-4">Quick Actions</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/admin/services" class="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition text-center">
                <i class="fas fa-plus mr-2"></i>Add New Service
            </a>
            <a href="/admin/content" class="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition text-center">
                <i class="fas fa-edit mr-2"></i>Manage Content
            </a>
            <a href="/admin/users" class="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition text-center">
                <i class="fas fa-users mr-2"></i>View Users
            </a>
        </div>
    </div>
</div>