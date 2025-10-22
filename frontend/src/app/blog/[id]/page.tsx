// app/blog/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Clock,
  User,
  Tag,
  ArrowLeft,
  Bookmark,
  ThumbsUp,
  Twitter,
  Facebook,
  Linkedin,
  Link as LinkIcon
} from "lucide-react"

interface BlogDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { id } = await params
  const blogPost = blogPosts.find(post => post.slug === id)

  if (!blogPost) {
    notFound()
  }

  const formattedDate = new Date(blogPost.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{blogPost.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/blog">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>

            {/* Article Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {blogPost.category}
              </Badge>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{blogPost.readTime} min read</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <User className="h-4 w-4" />
                <span className="text-sm">AI Insights Team</span>
              </div>
            </div>

            {/* Article Title */}
            <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              {blogPost.title}
            </h1>

            {/* Article Excerpt */}
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {blogPost.excerpt}
            </p>

            {/* Article Image */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg mb-8 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary/40 mb-2">
                  {blogPost.title.charAt(0).toUpperCase()}
                </div>
                <p className="text-muted-foreground">Article Illustration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card>
                  <CardContent className="p-8">
                    <div className="prose prose-lg max-w-none">
                      {getArticleContent(blogPost.id)}
                    </div>

                    {/* Article Tags */}
                    <div className="mt-8 pt-6 border-t">
                      <div className="flex items-center gap-2 mb-4">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Tags:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {blogPost.tags?.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        )) || (
                            <Badge variant="outline" className="text-xs">
                              {blogPost.category}
                            </Badge>
                          )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Article Actions */}
                <Card className="mt-6">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Button variant="outline" size="sm">
                          <ThumbsUp className="h-4 w-4 mr-2" />
                          Helpful
                        </Button>
                        <Button variant="outline" size="sm">
                          <Bookmark className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground mr-2">Share:</span>
                        <Button variant="ghost" size="sm">
                          <Twitter className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Facebook className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Linkedin className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <LinkIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Author Bio */}
                <Card className="mt-6">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">AI Insights Team</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Our team of AI experts and researchers brings you the latest insights
                          and developments in artificial intelligence and machine learning.
                        </p>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Related Articles */}
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {blogPosts
                      .filter(post => post.id !== blogPost.id && post.category === blogPost.category)
                      .slice(0, 2)
                      .map((post) => (
                        <Card key={post.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <Badge variant="outline" className="mb-3 text-xs">
                              {post.category}
                            </Badge>
                            <Link
                              href={`/blog/${post.slug}`}
                              className="block hover:text-primary transition-colors"
                            >
                              <h4 className="font-semibold mb-2 line-clamp-2 hover:underline">
                                {post.title}
                              </h4>
                            </Link>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {post.excerpt}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{new Date(post.date).toLocaleDateString()}</span>
                              <span>{post.readTime} min read</span>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Table of Contents */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Table of Contents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <nav className="space-y-2">
                      {getTableOfContents(blogPost.id).map((item, index) => (
                        <a
                          key={index}
                          href={`#${item.id}`}
                          className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </CardContent>
                </Card>

                {/* Newsletter Signup */}
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Stay Updated</h3>
                    <p className="text-sm text-primary-foreground/80 mb-4">
                      Get more insights like this delivered to your inbox.
                    </p>
                    <div className="space-y-3">
                      <input
                        type="email"
                        placeholder="Your email"
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/60 text-sm"
                      />
                      <Button className="w-full bg-white text-primary hover:bg-gray-50" size="sm">
                        Subscribe
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Article content functions
function getArticleContent(postId: string) {
  const content = {
    "ai-future-2025": (
      <div>
        <h2 id="introduction">Introduction</h2>
        <p>
          As we stand on the brink of 2025, artificial intelligence continues to evolve at an unprecedented pace.
          The technological advancements we&apos;re witnessing today will fundamentally reshape industries, societies,
          and the way we interact with technology.
        </p>

        <h2 id="key-trends">Key Trends Shaping 2025</h2>
        <h3>1. Multimodal AI Systems</h3>
        <p>
          The integration of multiple AI modalities - vision, language, and audio processing - will become
          the standard rather than the exception. This convergence will enable more natural and intuitive
          human-AI interactions.
        </p>

        <h3>2. Edge Computing Dominance</h3>
        <p>
          With the proliferation of IoT devices and the need for real-time processing, edge AI will become
          increasingly important. This shift will reduce latency and enhance privacy by processing data
          closer to its source.
        </p>

        <h3>3. Ethical AI Frameworks</h3>
        <p>
          As AI systems become more integrated into critical decision-making processes, robust ethical
          frameworks and governance structures will become essential for maintaining public trust.
        </p>

        <h2 id="industry-impact">Industry Impact</h2>
        <p>
          Every major industry will feel the impact of these AI advancements. Healthcare will benefit from
          more accurate diagnostics, finance will see improved risk assessment, and education will become
          more personalized and accessible.
        </p>

        <h2 id="conclusion">Conclusion</h2>
        <p>
          The future of AI in 2025 is bright and full of possibilities. By embracing these trends and
          addressing the associated challenges, we can build a future where AI enhances human potential
          and contributes positively to society.
        </p>
      </div>
    ),
    // Add more article content for other posts...
  }

  return content[postId as keyof typeof content] || (
    <div>
      <h2>Article Content</h2>
      <p>
        This comprehensive article explores the latest developments and insights in {postId.replace('-', ' ')}.
        The content covers key concepts, practical applications, and future implications of this important topic.
      </p>

      <h3>Key Takeaways</h3>
      <ul>
        <li>Understanding the fundamental concepts and principles</li>
        <li>Practical applications and real-world examples</li>
        <li>Future trends and emerging opportunities</li>
        <li>Best practices and implementation strategies</li>
      </ul>

      <h3>Conclusion</h3>
      <p>
        This topic represents a significant opportunity for innovation and growth.
        By staying informed and adopting best practices, organizations can leverage these
        advancements to achieve their goals and maintain competitive advantage.
      </p>
    </div>
  )
}

function getTableOfContents(postId: string) {
  const toc = {
    "ai-future-2025": [
      { id: "introduction", title: "Introduction" },
      { id: "key-trends", title: "Key Trends Shaping 2025" },
      { id: "industry-impact", title: "Industry Impact" },
      { id: "conclusion", title: "Conclusion" }
    ],
    // Add TOC for other posts...
  }

  return toc[postId as keyof typeof toc] || [
    { id: "introduction", title: "Introduction" },
    { id: "key-takeaways", title: "Key Takeaways" },
    { id: "conclusion", title: "Conclusion" }
  ]
}

// Blog posts data (same as in blog/page.tsx)
const blogPosts = [
  {
    id: "ai-future-2025",
    title: "The Future of AI in 2025: Trends and Predictions",
    excerpt: "Explore the groundbreaking developments shaping artificial intelligence and how they will impact businesses and society in the coming year.",
    date: "2025-01-15",
    readTime: 8,
    category: "AI Trends",
    image: "/api/placeholder/400/300",
    slug: "ai-future-2025",
    tags: ["AI", "Future", "Trends", "Predictions"]
  },
  {
    id: "machine-learning-best-practices",
    title: "Machine Learning Best Practices for Enterprise Applications",
    excerpt: "Learn essential practices for implementing machine learning solutions in enterprise environments with real-world examples.",
    date: "2025-01-12",
    readTime: 12,
    category: "Machine Learning",
    image: "/api/placeholder/400/300",
    slug: "machine-learning-best-practices",
    tags: ["Machine Learning", "Enterprise", "Best Practices"]
  },
  {
    id: "nlp-advancements",
    title: "Recent Advancements in Natural Language Processing",
    excerpt: "Discover the latest breakthroughs in NLP technology and their applications across various industries.",
    date: "2025-01-10",
    readTime: 10,
    category: "NLP",
    image: "/api/placeholder/400/300",
    slug: "nlp-advancements",
    tags: ["NLP", "Language Processing", "AI"]
  },
  {
    id: "ai-ethics-guide",
    title: "A Comprehensive Guide to AI Ethics and Responsible Development",
    excerpt: "Understanding the ethical considerations and best practices for developing responsible AI systems.",
    date: "2025-01-08",
    readTime: 15,
    category: "AI Ethics",
    image: "/api/placeholder/400/300",
    slug: "ai-ethics-guide",
    tags: ["AI Ethics", "Responsible AI", "Development"]
  },
  {
    id: "computer-vision-applications",
    title: "Computer Vision Applications in Modern Industries",
    excerpt: "Explore how computer vision technology is transforming healthcare, manufacturing, and retail sectors.",
    date: "2025-01-05",
    readTime: 9,
    category: "Computer Vision",
    image: "/api/placeholder/400/300",
    slug: "computer-vision-applications",
    tags: ["Computer Vision", "Industry", "Applications"]
  },
  {
    id: "ai-automation-workflows",
    title: "Building AI-Powered Automation Workflows",
    excerpt: "Step-by-step guide to creating efficient automation workflows using AI and machine learning.",
    date: "2025-01-03",
    readTime: 11,
    category: "Automation",
    image: "/api/placeholder/400/300",
    slug: "ai-automation-workflows",
    tags: ["Automation", "Workflows", "AI"]
  },
  {
    id: "data-privacy-ai",
    title: "Data Privacy and Security in AI Systems",
    excerpt: "Essential strategies for maintaining data privacy and security when working with AI and machine learning.",
    date: "2025-01-01",
    readTime: 13,
    category: "Data Privacy",
    image: "/api/placeholder/400/300",
    slug: "data-privacy-ai",
    tags: ["Data Privacy", "Security", "AI"]
  },
  {
    id: "ai-startup-guide",
    title: "Starting an AI Startup: Challenges and Opportunities",
    excerpt: "A comprehensive guide for entrepreneurs looking to build successful AI-powered startups.",
    date: "2024-12-28",
    readTime: 14,
    category: "Business",
    image: "/api/placeholder/400/300",
    slug: "ai-startup-guide",
    tags: ["Startup", "AI", "Business"]
  }
]