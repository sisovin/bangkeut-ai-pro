// components/blog-post-card.tsx
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

interface BlogPostCardProps {
  title: string
  excerpt: string
  date: string
  readTime: number
  category: string
  slug: string
}

export function BlogPostCard({
  title,
  excerpt,
  date,
  readTime,
  category,
  slug
}: BlogPostCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 group">
      <div className="flex h-full">
        {/* Image Section (1/4 width) */}
        <div className="w-1/4 relative overflow-hidden">
          <div className="aspect-square bg-muted flex items-center justify-center">
            {/* Image Placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
              <div className="text-4xl font-bold text-primary/40">
                {title.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>

          {/* Category Badge */}
          <div className="absolute top-2 left-2">
            <Badge variant="secondary" className="text-xs bg-white/90 text-gray-700 hover:bg-white">
              {category}
            </Badge>
          </div>
        </div>

        {/* Content Section (3/4 width) */}
        <CardContent className="w-3/4 p-6 flex flex-col justify-between">
          <div className="space-y-3">
            {/* Title as Link */}
            <Link
              href={`/blog/${slug}`}
              className="block group-hover:text-primary transition-colors"
            >
              <h3 className="text-xl font-bold leading-tight line-clamp-2 hover:underline">
                {title}
              </h3>
            </Link>

            {/* Date with Calendar Icon (Red Color) */}
            <div className="flex items-center gap-2 text-red-500">
              <Calendar className="h-4 w-4" />
              <span className="text-sm font-medium">{formattedDate}</span>
            </div>

            {/* Post Short Description */}
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
              {excerpt}
            </p>
          </div>

          {/* Read Time */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground pt-3 border-t">
            <Clock className="h-3 w-3" />
            <span>{readTime} min read</span>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}