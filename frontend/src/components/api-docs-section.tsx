// components/api-docs-section.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Code,
  Zap,
  Shield,
  Database,
  Brain,
  Globe,
  Star,
  ArrowRight,
  Play,
  Check
} from "lucide-react"

interface ApiDocsSectionProps {
  onApiSelect?: (apiId: string) => void
}

export function ApiDocsSection({ onApiSelect }: ApiDocsSectionProps) {
  const [activeTab, setActiveTab] = useState("all")
  const router = useRouter()

  const handleApiSelect = (apiId: string) => {
    // Call the optional prop callback if provided
    onApiSelect?.(apiId)
    // Navigate to the API detail page
    router.push(`/api-docs/${apiId}`)
  }

  const filteredApis = activeTab === "all"
    ? apis
    : apis.filter(api => api.category === activeTab)

  return (
    <section id="api-docs" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <Code className="h-3 w-3 mr-1 fill-current" />
            API Documentation
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Comprehensive{" "}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              API Reference
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our complete API documentation with interactive examples, detailed specifications,
            and comprehensive guides for seamless integration.
          </p>
        </div>

        {/* API Categories Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All APIs</TabsTrigger>
            <TabsTrigger value="nlp">NLP</TabsTrigger>
            <TabsTrigger value="vision">Vision</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* APIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredApis.map((api) => (
            <ApiCard
              key={api.id}
              {...api}
              onSelect={handleApiSelect}
            />
          ))}
        </div>

        {/* API Benefits Section */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Choose Our APIs?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our APIs are designed for reliability, scalability, and ease of integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {apiBenefits.map((benefit, index) => (
              <ApiBenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Integrate?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Get started with our APIs today. Comprehensive documentation, SDKs, and support await.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-50">
                Get API Key
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Play className="mr-2 h-4 w-4" />
                View Code Examples
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// API Card Component
function ApiCard({
  id,
  title,
  description,
  category,
  icon,
  endpoints,
  status,
  popularity,
  badge,
  onSelect
}: Api & { onSelect: (id: string) => void }) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 cursor-pointer">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
              {icon}
            </div>
            <div>
              <CardTitle className="text-lg">{title}</CardTitle>
              <CardDescription className="text-sm">{description}</CardDescription>
            </div>
          </div>
          {badge && (
            <Badge variant="secondary" className="text-xs">
              {badge}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-4">
          <Badge variant={status === 'stable' ? 'default' : status === 'beta' ? 'secondary' : 'outline'}>
            {status === 'stable' ? 'Stable' : status === 'beta' ? 'Beta' : 'Preview'}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-3 w-3 fill-current" />
            {popularity}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">
            {endpoints} endpoints available
          </p>
          <div className="flex flex-wrap gap-1">
            {getCategoryBadge(category)}
          </div>
        </div>

        <Button
          onClick={() => onSelect(id)}
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          variant="outline"
        >
          View Documentation
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

// API Benefit Card Component
function ApiBenefitCard({ title, description, icon }: ApiBenefit) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

// Helper function for category badges
function getCategoryBadge(category: string) {
  const categoryColors = {
    nlp: 'bg-blue-100 text-blue-800',
    vision: 'bg-green-100 text-green-800',
    data: 'bg-purple-100 text-purple-800',
    cloud: 'bg-orange-100 text-orange-800'
  }

  return (
    <Badge
      variant="outline"
      className={`text-xs ${categoryColors[category as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800'}`}
    >
      {category.toUpperCase()}
    </Badge>
  )
}

// Types
interface Api {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  endpoints: number
  status: 'stable' | 'beta' | 'preview'
  popularity: string
  badge?: string
}

interface ApiBenefit {
  title: string
  description: string
  icon: React.ReactNode
}

// API Benefits Data
const apiBenefits = [
  {
    title: "99.9% Uptime",
    description: "Enterprise-grade reliability with comprehensive monitoring",
    icon: <Check className="h-5 w-5" />
  },
  {
    title: "Global CDN",
    description: "Low-latency access from data centers worldwide",
    icon: <Globe className="h-5 w-5" />
  },
  {
    title: "Rate Limiting",
    description: "Flexible rate limits with automatic scaling options",
    icon: <Zap className="h-5 w-5" />
  },
  {
    title: "24/7 Support",
    description: "Round-the-clock technical support and documentation",
    icon: <Shield className="h-5 w-5" />
  }
]

// APIs Data
const apis: Api[] = [
  {
    id: "text-analysis",
    title: "Text Analysis API",
    description: "Advanced natural language processing for text analysis, sentiment detection, and entity recognition.",
    category: "nlp",
    icon: <Brain className="h-6 w-6" />,
    endpoints: 12,
    status: "stable",
    popularity: "4.8/5",
    badge: "Most Popular"
  },
  {
    id: "image-recognition",
    title: "Image Recognition API",
    description: "Powerful computer vision API for object detection, image classification, and scene understanding.",
    category: "vision",
    icon: <Globe className="h-6 w-6" />,
    endpoints: 8,
    status: "stable",
    popularity: "4.7/5"
  },
  {
    id: "speech-to-text",
    title: "Speech-to-Text API",
    description: "High-accuracy speech recognition with support for multiple languages and real-time processing.",
    category: "nlp",
    icon: <Code className="h-6 w-6" />,
    endpoints: 6,
    status: "stable",
    popularity: "4.6/5"
  },
  {
    id: "data-transformation",
    title: "Data Transformation API",
    description: "Intelligent data processing and transformation with automated schema detection and validation.",
    category: "data",
    icon: <Database className="h-6 w-6" />,
    endpoints: 15,
    status: "beta",
    popularity: "4.5/5",
    badge: "New"
  },
  {
    id: "translation",
    title: "Translation API",
    description: "Neural machine translation supporting 50+ languages with context-aware translations.",
    category: "nlp",
    icon: <Globe className="h-6 w-6" />,
    endpoints: 4,
    status: "stable",
    popularity: "4.9/5"
  },
  {
    id: "facial-recognition",
    title: "Facial Recognition API",
    description: "Advanced facial analysis including emotion detection, age estimation, and identity verification.",
    category: "vision",
    icon: <Shield className="h-6 w-6" />,
    endpoints: 10,
    status: "beta",
    popularity: "4.4/5"
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis API",
    description: "Real-time sentiment analysis with multi-language support and contextual understanding.",
    category: "nlp",
    icon: <Brain className="h-6 w-6" />,
    endpoints: 5,
    status: "stable",
    popularity: "4.7/5"
  },
  {
    id: "document-processing",
    title: "Document Processing API",
    description: "Intelligent document analysis, OCR, and structured data extraction from various formats.",
    category: "data",
    icon: <Database className="h-6 w-6" />,
    endpoints: 9,
    status: "stable",
    popularity: "4.6/5"
  }
]