<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="<?= $pageDescription ?? 'Bangkeut AI Pro - Advanced AI Solutions' ?>">
    <meta name="keywords" content="<?= $pageKeywords ?? 'AI, artificial intelligence, machine learning, automation' ?>">
    <title><?= $pageTitle ?? 'Bangkeut AI Pro' ?> - Advanced AI Solutions</title>

    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="<?= $pageTitle ?? 'Bangkeut AI Pro' ?>">
    <meta property="og:description" content="<?= $pageDescription ?? 'Advanced AI solutions for modern businesses' ?>">
    <meta property="og:image" content="<?= $ogImage ?? '/images/og-default.jpg' ?>">
    <meta property="og:url" content="<?= $canonicalUrl ?? $_SERVER['REQUEST_URI'] ?>">
    <meta property="og:type" content="website">

    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

    <!-- Styles -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))',
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        primary: {
                            DEFAULT: 'hsl(var(--primary))',
                            foreground: 'hsl(var(--primary-foreground))',
                            50: '#eff6ff',
                            100: '#dbeafe',
                            500: '#3b82f6',
                            600: '#2563eb',
                            700: '#1d4ed8',
                        },
                        secondary: {
                            DEFAULT: 'hsl(var(--secondary))',
                            foreground: 'hsl(var(--secondary-foreground))',
                        },
                        destructive: {
                            DEFAULT: 'hsl(var(--destructive))',
                            foreground: 'hsl(var(--destructive-foreground))',
                        },
                        muted: {
                            DEFAULT: 'hsl(var(--muted))',
                            foreground: 'hsl(var(--muted-foreground))',
                        },
                        accent: {
                            DEFAULT: 'hsl(var(--accent))',
                            foreground: 'hsl(var(--accent-foreground))',
                        },
                        popover: {
                            DEFAULT: 'hsl(var(--popover))',
                            foreground: 'hsl(var(--popover-foreground))',
                        },
                        card: {
                            DEFAULT: 'hsl(var(--card))',
                            foreground: 'hsl(var(--card-foreground))',
                        },
                    },
                    borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)',
                    },
                },
            },
        }
    </script>
    <style>
        :root {
            --background: 0 0% 100%;
            --foreground: 222.2 84% 4.9%;
            --card: 0 0% 100%;
            --card-foreground: 222.2 84% 4.9%;
            --popover: 0 0% 100%;
            --popover-foreground: 222.2 84% 4.9%;
            --primary: 221.2 83.2% 53.3%;
            --primary-foreground: 210 40% 98%;
            --secondary: 210 40% 96%;
            --secondary-foreground: 222.2 47.4% 11.2%;
            --muted: 210 40% 96%;
            --muted-foreground: 215.4 16.3% 46.9%;
            --accent: 210 40% 96%;
            --accent-foreground: 222.2 47.4% 11.2%;
            --destructive: 0 84.2% 60.2%;
            --destructive-foreground: 210 40% 98%;
            --border: 214.3 31.8% 91.4%;
            --input: 214.3 31.8% 91.4%;
            --ring: 221.2 83.2% 53.3%;
            --radius: 0.5rem;
        }

        .gradient-bg {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .dark .gradient-bg {
            background: linear-gradient(135deg, #4c51bf 0%, #6b46c1 100%);
        }

        .btn-primary {
            background-color: hsl(var(--primary));
            color: hsl(var(--primary-foreground));
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            font-weight: 500;
            transition: background-color 0.2s;
        }

        .btn-primary:hover {
            background-color: hsl(var(--primary) / 0.9);
        }

        .btn-secondary {
            background-color: hsl(var(--secondary));
            color: hsl(var(--secondary-foreground));
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            font-weight: 500;
            transition: background-color 0.2s;
        }

        .btn-secondary:hover {
            background-color: hsl(var(--secondary) / 0.8);
        }

        .btn-outline {
            border: 1px solid hsl(var(--input));
            background-color: hsl(var(--background));
            color: hsl(var(--foreground));
            padding: 0.5rem 1rem;
            border-radius: 0.375rem;
            font-weight: 500;
            transition: all 0.2s;
        }

        .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="/css/main.css" rel="stylesheet">

    <!-- Scripts -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
</head>
<body class="bg-background text-foreground">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div class="container mx-auto px-4 py-3 flex justify-between items-center">
            <a href="<?= $baseUrl ?>/php-web" class="text-2xl font-bold gradient-text">
                BangkeutAIPro
            </a>

            <nav class="hidden md:flex items-center space-x-8">
                <a href="<?= $baseUrl ?>/services" class="text-foreground/70 hover:text-foreground transition-colors">
                    Services
                </a>
                <a href="<?= $baseUrl ?>/labs" class="text-foreground/70 hover:text-foreground transition-colors">
                    Labs
                </a>
                <a href="<?= $baseUrl ?>/api-docs" class="text-foreground/70 hover:text-foreground transition-colors">
                    API Docs
                </a>
                <a href="<?= $baseUrl ?>/support" class="text-foreground/70 hover:text-foreground transition-colors">
                    Support
                </a>
                <a href="<?= $baseUrl ?>/blog" class="text-foreground/70 hover:text-foreground transition-colors">
                    Blog
                </a>
                <a href="<?= $baseUrl ?>/contact" class="text-foreground/70 hover:text-foreground transition-colors">
                    Contact
                </a>
            </nav>

            <div class="flex items-center space-x-4">
                <!-- Theme Toggle Button -->
                <button id="theme-toggle" class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 w-9">
                    <svg class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                    <svg class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                </button>

                <?php if ($this->isAuthenticated()): ?>
                    <?php $user = $this->getUser(); ?>
                    <div class="relative">
                        <button id="user-menu-button" class="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 rounded-full">
                            <span class="bg-primary text-primary-foreground h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium">
                                <?= strtoupper(substr($user['first_name'] ?? 'U', 0, 1) . substr($user['last_name'] ?? '', 0, 1)) ?>
                            </span>
                        </button>
                        <div id="user-menu" class="hidden absolute right-0 mt-2 w-56 bg-card rounded-md border shadow-lg z-50">
                            <div class="px-4 py-3 border-b">
                                <p class="text-sm font-medium text-foreground">
                                    <?= htmlspecialchars(($user['first_name'] ?? '') . ' ' . ($user['last_name'] ?? '')) ?>
                                </p>
                                <p class="text-xs text-muted-foreground">
                                    <?= htmlspecialchars($user['email'] ?? '') ?>
                                </p>
                            </div>
                            <div class="py-1">
                                <a href="<?= $baseUrl ?>/dashboard" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground">
                                    Dashboard
                                </a>
                                <a href="<?= $baseUrl ?>/profile" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground">
                                    Profile Settings
                                </a>
                                <div class="border-t my-1"></div>
                                <a href="<?= $baseUrl ?>/logout" class="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground">
                                    Sign Out
                                </a>
                            </div>
                        </div>
                    </div>
                <?php else: ?>
                    <div class="hidden md:flex items-center space-x-3">
                        <a href="<?= $baseUrl ?>/login" class="text-foreground/70 hover:text-foreground transition-colors text-sm font-medium">
                            Sign In
                        </a>
                        <a href="<?= $baseUrl ?>/register" class="btn-primary">
                            Sign Up
                        </a>
                    </div>
                <?php endif; ?>

                <!-- Mobile menu button -->
                <button id="mobile-menu-button" class="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 w-9">
                    <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>

        <!-- Mobile menu -->
        <div id="mobile-menu" class="hidden md:hidden absolute top-full left-0 right-0 bg-card border-b shadow-lg">
            <nav class="flex flex-col space-y-4 p-4">
                <a href="<?= $baseUrl ?>/services" class="text-foreground/70 hover:text-foreground transition-colors">
                    Services
                </a>
                <a href="<?= $baseUrl ?>/labs" class="text-foreground/70 hover:text-foreground transition-colors">
                    Labs
                </a>
                <a href="<?= $baseUrl ?>/api-docs" class="text-foreground/70 hover:text-foreground transition-colors">
                    API Docs
                </a>
                <a href="<?= $baseUrl ?>/support" class="text-foreground/70 hover:text-foreground transition-colors">
                    Support
                </a>
                <a href="<?= $baseUrl ?>/blog" class="text-foreground/70 hover:text-foreground transition-colors">
                    Blog
                </a>
                <a href="<?= $baseUrl ?>/contact" class="text-foreground/70 hover:text-foreground transition-colors">
                    Contact
                </a>
                <div class="pt-4 border-t flex flex-col space-y-2">
                    <?php if ($this->isAuthenticated()): ?>
                        <?php $user = $this->getUser(); ?>
                        <div class="px-4 py-2 border-b">
                            <p class="text-sm font-medium text-foreground">
                                <?= htmlspecialchars(($user['first_name'] ?? '') . ' ' . ($user['last_name'] ?? '')) ?>
                            </p>
                            <p class="text-xs text-muted-foreground">
                                <?= htmlspecialchars($user['email'] ?? '') ?>
                            </p>
                        </div>
                        <a href="<?= $baseUrl ?>/dashboard" class="text-foreground/70 hover:text-foreground transition-colors">
                            Dashboard
                        </a>
                        <a href="<?= $baseUrl ?>/profile" class="text-foreground/70 hover:text-foreground transition-colors">
                            Profile Settings
                        </a>
                        <a href="<?= $baseUrl ?>/logout" class="text-foreground/70 hover:text-foreground transition-colors">
                            Sign Out
                        </a>
                    <?php else: ?>
                        <a href="<?= $baseUrl ?>/login" class="text-foreground/70 hover:text-foreground transition-colors">
                            Sign In
                        </a>
                        <a href="<?= $baseUrl ?>/register" class="btn-primary text-center">
                            Sign Up
                        </a>
                    <?php endif; ?>
                </div>
            </nav>
        </div>
    </header>

    <!-- Flash Messages -->
    <?php $flash = $this->getFlash(); ?>
    <?php if ($flash): ?>
        <div class="container mx-auto px-4 py-4">
            <div class="bg-<?= $flash['type'] === 'error' ? 'destructive/10 border-destructive' : 'green-50 border-green-200' ?> border text-<?= $flash['type'] === 'error' ? 'destructive' : 'green-800' ?> px-4 py-3 rounded-md">
                <?= htmlspecialchars($flash['message']) ?>
            </div>
        </div>
    <?php endif; ?>

    <!-- Main Content -->
    <main class="flex-1">
        <?php include $this->viewFile; ?>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 pt-12 pb-6">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                <!-- Brand Section -->
                <div class="lg:col-span-2">
                    <div class="logo mb-4">
                        <h3 class="text-2xl font-bold gradient-text">BangkeutAIPro</h3>
                    </div>
                    <p class="mb-6 max-w-md">
                        Use AI services easily and cost-effectively with BangkeutAIPro. Enjoy ChatGPT Plus, Voice AI, and VideoAI at lower costs.
                    </p>
                    <div class="social-links flex space-x-4">
                        <a href="#" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Telegram">
                            📢
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Zalo">
                            💬
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Facebook">
                            👍
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="WhatsApp">
                            💬
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="YouTube">
                            🎥
                        </a>
                    </div>
                </div>

                <!-- Services Section -->
                <div>
                    <h4 class="text-white font-bold mb-4">Services</h4>
                    <ul class="space-y-2">
                        <li><a href="<?= $baseUrl ?>/services/chatgpt-plus" class="hover:text-white transition-colors">ChatGPT Plus</a></li>
                        <li><a href="<?= $baseUrl ?>/services/voice-ai" class="hover:text-white transition-colors">Voice AI</a></li>
                        <li><a href="<?= $baseUrl ?>/services/video-ai" class="hover:text-white transition-colors">VideoAI</a></li>
                        <li><a href="<?= $baseUrl ?>/services/ai-labs" class="hover:text-white transition-colors">AI Labs</a></li>
                        <li><a href="<?= $baseUrl ?>/services/api-access" class="hover:text-white transition-colors">API Access</a></li>
                        <li><a href="<?= $baseUrl ?>/services/enterprise" class="hover:text-white transition-colors">Enterprise</a></li>
                    </ul>
                </div>

                <!-- Support Section -->
                <div>
                    <h4 class="text-white font-bold mb-4">Support</h4>
                    <ul class="space-y-2">
                        <li><a href="/api-docs" class="hover:text-white transition-colors">API Documentation</a></li>
                        <li><a href="/support" class="hover:text-white transition-colors">Support Portal</a></li>
                        <li><a href="/support/payment-methods" class="hover:text-white transition-colors">Payment Methods</a></li>
                        <li><a href="/support/payment-history" class="hover:text-white transition-colors">Payment History</a></li>
                        <li><a href="/contact" class="hover:text-white transition-colors">Contact Support</a></li>
                        <li><a href="/support/help-center" class="hover:text-white transition-colors">Help Center</a></li>
                    </ul>
                </div>

                <!-- Company Section -->
                <div>
                    <h4 class="text-white font-bold mb-4">Company</h4>
                    <ul class="space-y-2">
                        <li><a href="/about" class="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="/blog" class="hover:text-white transition-colors">Blog</a></li>
                        <li><a href="/careers" class="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="/terms" class="hover:text-white transition-colors">Terms of Service</a></li>
                        <li><a href="/privacy" class="hover:text-white transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>

            <!-- Newsletter Section -->
            <div class="mt-12 border-t border-gray-800 pt-8">
                <div class="flex flex-col md:flex-row justify-between items-center">
                    <div class="mb-4 md:mb-0">
                        <h4 class="text-white font-bold mb-2">Stay Updated</h4>
                        <p class="text-gray-400">Get the latest updates on AI services and features.</p>
                    </div>
                    <div class="flex flex-col sm:flex-row gap-2">
                        <input type="email" placeholder="Enter your email" class="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary">
                        <button class="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors font-medium">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <!-- Bottom Bar -->
            <div class="mt-8 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
                <p class="text-sm">© 2025 BangkeutAIPro. All rights reserved.</p>
                <div class="flex space-x-6 mt-4 md:mt-0">
                    <a href="<?= $baseUrl ?>/privacy" class="text-sm hover:text-white transition-colors">Privacy Policy</a>
                    <a href="<?= $baseUrl ?>/terms" class="text-sm hover:text-white transition-colors">Terms of Service</a>
                    <a href="<?= $baseUrl ?>/cookie" class="text-sm hover:text-white transition-colors">Cookie Policy</a>
                </div>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script>
        // Theme toggle functionality
        document.addEventListener('DOMContentLoaded', function() {
            const themeToggle = document.getElementById('theme-toggle');
            const html = document.documentElement;

            // Check for saved theme preference or default to light mode
            const currentTheme = localStorage.getItem('theme') || 'light';
            if (currentTheme === 'dark') {
                html.classList.add('dark');
            }

            themeToggle.addEventListener('click', function() {
                if (html.classList.contains('dark')) {
                    html.classList.remove('dark');
                    localStorage.setItem('theme', 'light');
                } else {
                    html.classList.add('dark');
                    localStorage.setItem('theme', 'dark');
                }
            });

            // Mobile menu functionality
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            mobileMenuButton.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });

            // User menu functionality
            const userMenuButton = document.getElementById('user-menu-button');
            const userMenu = document.getElementById('user-menu');

            if (userMenuButton && userMenu) {
                userMenuButton.addEventListener('click', function() {
                    userMenu.classList.toggle('hidden');
                });

                // Close user menu when clicking outside
                document.addEventListener('click', function(event) {
                    if (!userMenuButton.contains(event.target) && !userMenu.contains(event.target)) {
                        userMenu.classList.add('hidden');
                    }
                });
            }
        });
    </script>
    <script src="/js/main.js"></script>
</body>
</html>