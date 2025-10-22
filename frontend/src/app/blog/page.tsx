// app/blog/page.tsx
import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BlogPostCard } from "@/components/blog-post-card"
import { BlogSidebar } from "@/components/blog-sidebar"
import {
  ArrowRight,
  BookOpen,
  TrendingUp
} from "lucide-react"

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden theme-gradient text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 bg-white/10 text-white hover:bg-white/20 border-white/20">
              <BookOpen className="h-4 w-4 mr-2" />
              Blog & Insights
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Insights &{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Innovations
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest trends, tutorials, and insights from our AI experts.
              Discover how artificial intelligence is transforming industries and businesses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold px-8">
                Explore Latest Posts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 px-8">
                Subscribe to Newsletter
              </Button>
            </div>

            {/* Blog Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">150+</div>
                <div className="text-blue-200">Articles Published</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">50K+</div>
                <div className="text-blue-200">Monthly Readers</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">25+</div>
                <div className="text-blue-200">Expert Authors</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold mb-2">95%</div>
                <div className="text-blue-200">Reader Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content - Latest Posts (3/4 width) */}
              <div className="lg:col-span-3 space-y-8">
                {/* Section Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">Latest Posts</h2>
                    <p className="text-muted-foreground">
                      Discover our most recent insights and tutorials
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Updated Daily
                  </Badge>
                </div>

                {/* Blog Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Suspense fallback={<BlogPostsSkeleton />}>
                    {blogPosts.slice(0, 8).map((post) => (
                      <BlogPostCard key={post.id} {...post} />
                    ))}
                  </Suspense>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center space-x-2 pt-8">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
                    1
                  </Button>
                  <Button variant="outline" size="sm">
                    2
                  </Button>
                  <Button variant="outline" size="sm">
                    3
                  </Button>
                  <span className="px-2">...</span>
                  <Button variant="outline" size="sm">
                    10
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>

              {/* Sidebar (1/4 width) */}
              <div className="lg:col-span-1">
                <Suspense fallback={<SidebarSkeleton />}>
                  <BlogSidebar />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Get the latest AI insights, tutorials, and industry news delivered to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="bg-white text-primary hover:bg-gray-50">
                Subscribe
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <p className="text-sm text-primary-foreground/60 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

// Loading skeletons
function BlogPostsSkeleton() {
  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i} className="overflow-hidden">
          <div className="flex">
            <div className="w-1/4 bg-muted animate-pulse h-32"></div>
            <CardContent className="w-3/4 p-6">
              <div className="space-y-3">
                <div className="h-6 bg-muted rounded animate-pulse"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                <div className="space-y-2 pt-2">
                  <div className="h-3 bg-muted rounded animate-pulse"></div>
                  <div className="h-3 bg-muted rounded animate-pulse"></div>
                  <div className="h-3 bg-muted rounded animate-pulse w-3/4"></div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      ))}
    </>
  )
}

function SidebarSkeleton() {
  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-4">
          <div className="h-10 bg-muted rounded animate-pulse mb-4"></div>
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-4 bg-muted rounded animate-pulse"></div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="h-6 bg-muted rounded animate-pulse mb-4"></div>
          <div className="space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-12 h-12 bg-muted rounded animate-pulse"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded animate-pulse"></div>
                  <div className="h-3 bg-muted rounded animate-pulse w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Mock blog posts data
const blogPosts = [
  {
    id: "ai-future-2025",
    title: "The Future of AI in 2025: Trends and Predictions",
    excerpt: "Explore the groundbreaking developments shaping artificial intelligence and how they will impact businesses and society in the coming year.",
    date: "2025-01-15",
    readTime: 8,
    category: "AI Trends",
    image: "/api/placeholder/400/300",
    slug: "ai-future-2025"
  },
  {
    id: "machine-learning-best-practices",
    title: "Machine Learning Best Practices for Enterprise Applications",
    excerpt: "Learn essential practices for implementing machine learning solutions in enterprise environments with real-world examples.",
    date: "2025-01-12",
    readTime: 12,
    category: "Machine Learning",
    image: "/api/placeholder/400/300",
    slug: "machine-learning-best-practices"
  },
  {
    id: "nlp-advancements",
    title: "Recent Advancements in Natural Language Processing",
    excerpt: "Discover the latest breakthroughs in NLP technology and their applications across various industries.",
    date: "2025-01-10",
    readTime: 10,
    category: "NLP",
    image: "/api/placeholder/400/300",
    slug: "nlp-advancements"
  },
  {
    id: "ai-ethics-guide",
    title: "A Comprehensive Guide to AI Ethics and Responsible Development",
    excerpt: "Understanding the ethical considerations and best practices for developing responsible AI systems.",
    date: "2025-01-08",
    readTime: 15,
    category: "AI Ethics",
    image: "/api/placeholder/400/300",
    slug: "ai-ethics-guide"
  },
  {
    id: "computer-vision-applications",
    title: "Computer Vision Applications in Modern Industries",
    excerpt: "Explore how computer vision technology is transforming healthcare, manufacturing, and retail sectors.",
    date: "2025-01-05",
    readTime: 9,
    category: "Computer Vision",
    image: "/api/placeholder/400/300",
    slug: "computer-vision-applications"
  },
  {
    id: "ai-automation-workflows",
    title: "Building AI-Powered Automation Workflows",
    excerpt: "Step-by-step guide to creating efficient automation workflows using AI and machine learning.",
    date: "2025-01-03",
    readTime: 11,
    category: "Automation",
    image: "/api/placeholder/400/300",
    slug: "ai-automation-workflows"
  },
  {
    id: "data-privacy-ai",
    title: "Data Privacy and Security in AI Systems",
    excerpt: "Essential strategies for maintaining data privacy and security when working with AI and machine learning.",
    date: "2025-01-01",
    readTime: 13,
    category: "Data Privacy",
    image: "/api/placeholder/400/300",
    slug: "data-privacy-ai"
  },
  {
    id: "ai-startup-guide",
    title: "Starting an AI Startup: Challenges and Opportunities",
    excerpt: "A comprehensive guide for entrepreneurs looking to build successful AI-powered startups.",
    date: "2024-12-28",
    readTime: 14,
    category: "Business",
    image: "/api/placeholder/400/300",
    slug: "ai-startup-guide"
  }
]