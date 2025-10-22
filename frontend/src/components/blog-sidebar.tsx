// components/blog-sidebar.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Calendar,
  TrendingUp,
  Tag,
  ArrowRight
} from "lucide-react"

export function BlogSidebar() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search functionality
  }

  return (
    <div className="space-y-6">
      {/* Quick Search */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Search className="h-4 w-4" />
            Quick Search
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-3">
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
            <Button type="submit" className="w-full" size="sm">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </form>

          {/* Popular Search Terms */}
          <div className="mt-4">
            <p className="text-sm text-muted-foreground mb-2">Popular searches:</p>
            <div className="flex flex-wrap gap-1">
              {["AI Trends", "Machine Learning", "NLP", "Computer Vision", "Ethics"].map((term) => (
                <Badge
                  key={term}
                  variant="outline"
                  className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground"
                  onClick={() => setSearchQuery(term)}
                >
                  {term}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories and Posts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Tag className="h-4 w-4" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {blogCategories.map((category) => (
            <div key={category.name} className="flex items-center justify-between">
              <Link
                href={`/blog?category=${category.slug}`}
                className="text-sm hover:text-primary transition-colors flex-1"
              >
                {category.name}
              </Link>
              <Badge variant="secondary" className="text-xs ml-2">
                {category.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Popular Posts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Popular Posts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {popularPosts.map((post, index) => (
            <div key={post.id} className="flex gap-3 group cursor-pointer">
              {/* Image Placeholder (1/4 left) */}
              <div className="w-1/4 flex-shrink-0">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-md flex items-center justify-center">
                  <span className="text-lg font-bold text-primary/60">
                    {index + 1}
                  </span>
                </div>
              </div>

              {/* Content (3/4 right) */}
              <div className="w-3/4 min-w-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="block group-hover:text-primary transition-colors"
                >
                  <h4 className="text-sm font-medium line-clamp-2 leading-tight mb-1 hover:underline">
                    {post.title}
                  </h4>
                </Link>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}</span>
                </div>
              </div>
            </div>
          ))}

          <div className="pt-2 border-t">
            <Link
              href="/blog?sort=popular"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all popular posts
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Newsletter Signup */}
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold mb-2">Stay Updated</h3>
          <p className="text-sm text-primary-foreground/80 mb-4">
            Get the latest AI insights delivered to your inbox.
          </p>
          <div className="space-y-3">
            <Input
              type="email"
              placeholder="Your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
            />
            <Button className="w-full bg-white text-primary hover:bg-gray-50">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Blog categories data
const blogCategories = [
  { name: "AI Trends", slug: "ai-trends", count: 25 },
  { name: "Machine Learning", slug: "machine-learning", count: 32 },
  { name: "Natural Language Processing", slug: "nlp", count: 18 },
  { name: "Computer Vision", slug: "computer-vision", count: 15 },
  { name: "AI Ethics", slug: "ai-ethics", count: 12 },
  { name: "Data Science", slug: "data-science", count: 28 },
  { name: "Automation", slug: "automation", count: 20 },
  { name: "Business Intelligence", slug: "business-intelligence", count: 16 }
]

// Popular posts data (8 items as specified)
const popularPosts = [
  {
    id: "ai-future-2025",
    title: "The Future of AI in 2025: Trends and Predictions That Will Shape Tomorrow",
    date: "2025-01-15",
    slug: "ai-future-2025"
  },
  {
    id: "machine-learning-guide",
    title: "Complete Guide to Machine Learning: From Basics to Advanced Applications",
    date: "2025-01-12",
    slug: "machine-learning-guide"
  },
  {
    id: "nlp-breakthroughs",
    title: "Major Breakthroughs in Natural Language Processing Technology",
    date: "2025-01-10",
    slug: "nlp-breakthroughs"
  },
  {
    id: "computer-vision-industry",
    title: "How Computer Vision is Revolutionizing Industrial Automation",
    date: "2025-01-08",
    slug: "computer-vision-industry"
  },
  {
    id: "ai-ethics-framework",
    title: "Building an Ethical Framework for Artificial Intelligence Development",
    date: "2025-01-05",
    slug: "ai-ethics-framework"
  },
  {
    id: "data-privacy-ai",
    title: "Data Privacy and Security Considerations in AI Systems",
    date: "2025-01-03",
    slug: "data-privacy-ai"
  },
  {
    id: "ai-startup-success",
    title: "Success Stories: How AI Startups Are Disrupting Traditional Industries",
    date: "2025-01-01",
    slug: "ai-startup-success"
  },
  {
    id: "automation-workflows",
    title: "Creating Efficient Automation Workflows with AI and Machine Learning",
    date: "2024-12-28",
    slug: "automation-workflows"
  }
]