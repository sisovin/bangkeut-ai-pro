<?php
use App\Components\Button;
use App\Components\Card;
?>

<!-- Home Page Content -->
<section class="gradient-bg text-white py-16 md:py-24">
    <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">
            Use AI Services Easily and Cost-Effectively
        </h1>
        <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Access powerful AI tools like ChatGPT Plus, Voice AI, and VideoAI at affordable prices.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
            <?= Button::primary('Sign Up Now', '/register', ['size' => 'lg']) ?>
            <?= Button::outline('Sign In', '/login', ['size' => 'lg', 'class' => 'bg-transparent border-2 border-white text-white hover:bg-white/10']) ?>
        </div>
    </div>
</section>

<section class="py-16">
    <div class="container mx-auto px-4">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">Our Services</h2>
            <p class="text-muted-foreground max-w-2xl mx-auto">Discover our comprehensive range of AI-powered solutions designed to transform your business operations.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <?php
            $services = [
                [
                    'icon' => 'fas fa-brain',
                    'title' => 'Machine Learning',
                    'description' => 'Advanced machine learning models for predictive analytics, pattern recognition, and automated decision making.',
                    'link' => '/services/machine-learning'
                ],
                [
                    'icon' => 'fas fa-language',
                    'title' => 'Natural Language Processing',
                    'description' => 'Intelligent text analysis, sentiment detection, and conversational AI for enhanced customer interactions.',
                    'link' => '/services/natural-language-processing'
                ],
                [
                    'icon' => 'fas fa-eye',
                    'title' => 'Computer Vision',
                    'description' => 'Image recognition, object detection, and visual analytics for automated inspection and monitoring.',
                    'link' => '/services/computer-vision'
                ]
            ];

            foreach ($services as $service) {
                $content = '
                    <div class="text-primary mb-4">
                        <i class="' . $service['icon'] . ' text-4xl"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">' . htmlspecialchars($service['title']) . '</h3>
                    <p class="text-muted-foreground mb-4">' . htmlspecialchars($service['description']) . '</p>
                    <a href="' . htmlspecialchars($service['link']) . '" class="text-primary hover:text-primary/80 font-medium">Learn More →</a>
                ';
                echo Card::simple($content);
            }
            ?>

        </div>

        <div class="text-center mt-8">
            <?= Button::primary('View All Services', '/services', ['size' => 'lg']) ?>
        </div>
    </div>
</section>

<!-- Pricing Section -->
<section class="py-16 bg-muted/50">
    <div class="container mx-auto px-4">
        <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
                Access powerful AI services at affordable prices. Choose the plan that fits your needs.
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <!-- ChatGPT Plus Package -->
            <div class="bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition">
                <div class="p-6">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="p-2 bg-primary/10 rounded-lg text-primary">
                            <i class="fas fa-comments text-xl"></i>
                        </div>
                        <h3 class="text-xl font-semibold">ChatGPT Plus</h3>
                    </div>
                    <p class="text-muted-foreground mb-4">Unlimited access to GPT-4 with image generation capabilities.</p>
                    <div class="text-3xl font-bold mb-4">$0.28<span class="text-lg font-normal text-muted-foreground">/day</span></div>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>GPT-4 & GPT-4 Turbo Access</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Unlimited Conversations</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Image Generation (DALL-E 3)</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>File Upload Support</span>
                        </li>
                    </ul>
                    <a href="/packages/chatgpt-plus" class="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium text-center block">
                        Get Started
                    </a>
                </div>
            </div>

            <!-- Voice AI Package -->
            <div class="bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition">
                <div class="p-6">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="p-2 bg-primary/10 rounded-lg text-primary">
                            <i class="fas fa-microphone text-xl"></i>
                        </div>
                        <h3 class="text-xl font-semibold">Voice AI</h3>
                    </div>
                    <p class="text-muted-foreground mb-4">Generate realistic speech with advanced text-to-speech technology.</p>
                    <div class="text-3xl font-bold mb-4">$4.00<span class="text-lg font-normal text-muted-foreground">/200K credits</span></div>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>100+ Natural Voices</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>30+ Languages Supported</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Real-time Processing</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Custom Voice Cloning</span>
                        </li>
                    </ul>
                    <a href="/packages/voice-ai" class="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium text-center block">
                        Get Started
                    </a>
                </div>
            </div>

            <!-- VideoAI Package -->
            <div class="bg-card rounded-lg border shadow-sm overflow-hidden hover:shadow-lg transition relative">
                <div class="absolute -top-3 -right-3">
                    <span class="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                        <i class="fas fa-star mr-1"></i>Popular
                    </span>
                </div>
                <div class="p-6">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="p-2 bg-primary/10 rounded-lg text-primary">
                            <i class="fas fa-video text-xl"></i>
                        </div>
                        <h3 class="text-xl font-semibold">VideoAI</h3>
                    </div>
                    <p class="text-muted-foreground mb-4">Create stunning videos from text prompts with advanced generation models.</p>
                    <div class="text-3xl font-bold mb-4">$0.50<span class="text-lg font-normal text-muted-foreground">/day</span></div>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Text-to-Video Generation</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>4K Resolution Output</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Multiple Style Presets</span>
                        </li>
                        <li class="flex items-center gap-2 text-sm">
                            <i class="fas fa-check text-green-500"></i>
                            <span>Background Removal</span>
                        </li>
                    </ul>
                    <a href="/packages/video-ai" class="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors font-medium text-center block">
                        Get Started
                    </a>
                </div>
            </div>
        </div>

        <!-- Enterprise CTA -->
        <div class="text-center">
            <div class="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
                <h3 class="text-2xl md:text-3xl font-bold mb-4">
                    Need Enterprise Solutions?
                </h3>
                <p class="text-blue-100 mb-8 max-w-2xl mx-auto">
                    Custom AI solutions with dedicated support, enhanced security, and SLAs for large organizations.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="/contact" class="bg-white text-blue-600 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors font-medium">
                        Contact Sales <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                    <a href="/enterprise" class="border-2 border-white text-white px-6 py-3 rounded-md hover:bg-white/10 transition-colors font-medium">
                        <i class="fas fa-building mr-2"></i> Learn More
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="bg-muted/50 py-16">
    <div class="container mx-auto px-4">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">Why Choose Bangkeut AI Pro?</h2>
            <p class="text-muted-foreground max-w-2xl mx-auto">We combine cutting-edge technology with deep industry expertise to deliver solutions that drive real business value.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="text-center">
                <div class="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-rocket text-2xl"></i>
                </div>
                <h3 class="text-xl font-semibold mb-2">Fast Implementation</h3>
                <p class="text-muted-foreground">Rapid deployment and integration with your existing systems.</p>
            </div>

            <div class="text-center">
                <div class="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-shield-alt text-2xl"></i>
                </div>
                <h3 class="text-xl font-semibold mb-2">Enterprise Security</h3>
                <p class="text-muted-foreground">Bank-level security and compliance with industry standards.</p>
            </div>

            <div class="text-center">
                <div class="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-chart-line text-2xl"></i>
                </div>
                <h3 class="text-xl font-semibold mb-2">Measurable Results</h3>
                <p class="text-muted-foreground">Track performance and ROI with comprehensive analytics.</p>
            </div>

            <div class="text-center">
                <div class="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-headset text-2xl"></i>
                </div>
                <h3 class="text-xl font-semibold mb-2">24/7 Support</h3>
                <p class="text-muted-foreground">Round-the-clock technical support and maintenance.</p>
            </div>
        </div>
    </div>
</section>

<section class="py-16">
    <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p class="text-muted-foreground mb-8 max-w-2xl mx-auto">Join thousands of businesses already leveraging AI to stay ahead of the competition. Contact us today for a free consultation.</p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
            <?= Button::primary('Contact Us', '/contact', ['size' => 'lg']) ?>
            <?= Button::outline('Sign Up Free', '/register', ['size' => 'lg']) ?>
        </div>
    </div>
</section>