// components/services-section.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MessageCircle,
  Zap,
  Video,
  Brain,
  Code,
  Shield,
  Clock,
  Users,
  Check,
  Star,
  ArrowRight,
  Play
} from "lucide-react"

interface ServicesSectionProps {
  onServiceSelect?: (serviceId: string) => void
}

export function ServicesSection({ onServiceSelect }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState("all")
  const router = useRouter()

  const handleServiceSelect = (serviceId: string) => {
    // Call the optional prop callback if provided
    onServiceSelect?.(serviceId)
    // Navigate to the service detail page
    router.push(`/services/${serviceId}`)
  }

  const filteredServices = activeTab === "all"
    ? services
    : services.filter(service => service.category === activeTab)

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Our AI Services
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Powerful AI Solutions for{" "}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Every Need
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Access cutting-edge AI technologies through our comprehensive suite of services.
            From conversational AI to video generation, we provide the tools you need to innovate.
          </p>
        </div>

        {/* Service Categories Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Services</TabsTrigger>
            <TabsTrigger value="chat">Chat & Text</TabsTrigger>
            <TabsTrigger value="voice">Voice AI</TabsTrigger>
            <TabsTrigger value="video">Video AI</TabsTrigger>
            <TabsTrigger value="labs">Labs</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              {...service}
              onSelect={handleServiceSelect}
            />
          ))}
        </div>

        {/* Features Section */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Choose Our AI Services?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with user-friendly interfaces to deliver
              exceptional AI experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Workflow?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of developers and businesses already using BangkeutAIPro
              to accelerate their AI projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-50">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Types
interface Service {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  features: string[]
  isPopular?: boolean
  price?: string
  badge?: string
}

interface Feature {
  title: string
  description: string
  icon: React.ReactNode
}

// Services Data
const services: Service[] = [
  {
    id: "chatgpt-plus",
    title: "ChatGPT Plus",
    description: "Advanced conversational AI with unlimited access to GPT-4 and image generation capabilities.",
    category: "chat",
    icon: <MessageCircle className="h-8 w-8" />,
    features: [
      "GPT-4 & GPT-4 Turbo Access",
      "Unlimited Conversations",
      "Image Generation (DALL-E 3)",
      "File Upload Support",
      "Web Browsing"
    ],
    isPopular: true,
    price: "From $0.28/day",
    badge: "Most Popular"
  },
  {
    id: "voice-ai",
    title: "Voice AI",
    description: "Generate realistic speech with our state-of-the-art text-to-speech technology.",
    category: "voice",
    icon: <Zap className="h-8 w-8" />,
    features: [
      "100+ Natural Voices",
      "30+ Languages Supported",
      "Real-time Processing",
      "Custom Voice Cloning",
      "Batch Processing"
    ],
    price: "From $4.00/200K credits"
  },
  {
    id: "video-ai",
    title: "VideoAI",
    description: "Create stunning videos from text prompts with our advanced video generation models.",
    category: "video",
    icon: <Video className="h-8 w-8" />,
    features: [
      "Text-to-Video Generation",
      "4K Resolution Output",
      "Multiple Style Presets",
      "Background Removal",
      "Auto Captioning"
    ],
    isPopular: true,
    price: "$0.50/day",
    badge: "New"
  },
  {
    id: "ai-labs",
    title: "AI Labs",
    description: "Experiment with cutting-edge AI models and technologies before they're widely available.",
    category: "labs",
    icon: <Brain className="h-8 w-8" />,
    features: [
      "Early Model Access",
      "Experimental Features",
      "Developer Tools",
      "API Sandbox",
      "Community Access"
    ]
  },
  {
    id: "api-access",
    title: "API Access",
    description: "Integrate our AI services directly into your applications with robust API endpoints.",
    category: "chat",
    icon: <Code className="h-8 w-8" />,
    features: [
      "RESTful API",
      "WebSocket Support",
      "Rate Limiting",
      "Detailed Documentation",
      "24/7 Support"
    ]
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description: "Custom AI solutions with dedicated support, enhanced security, and SLAs for businesses.",
    category: "labs",
    icon: <Shield className="h-8 w-8" />,
    features: [
      "Dedicated Support",
      "Custom Model Training",
      "Enhanced Security",
      "SLA Guarantees",
      "White-label Solutions"
    ]
  }
]

const features: Feature[] = [
  {
    title: "99.9% Uptime",
    description: "Reliable service with guaranteed availability for your critical applications.",
    icon: <Clock className="h-6 w-6" />
  },
  {
    title: "Global Scale",
    description: "Serve users worldwide with our distributed infrastructure and low-latency networks.",
    icon: <Users className="h-6 w-6" />
  },
  {
    title: "Enterprise Security",
    description: "Bank-level security with encryption, compliance, and privacy protections.",
    icon: <Shield className="h-6 w-6" />
  },
  {
    title: "Easy Integration",
    description: "Simple APIs and comprehensive documentation for quick implementation.",
    icon: <Check className="h-6 w-6" />
  }
]

// Service Card Component
interface ServiceCardProps extends Service {
  onSelect: (serviceId: string) => void
}

function ServiceCard({
  id,
  title,
  description,
  icon,
  features,
  isPopular,
  price,
  badge,
  onSelect
}: ServiceCardProps) {
  return (
    <Card className={`group relative overflow-hidden transition-all duration-300 hover:shadow-lg ${isPopular ? 'border-primary/20 ring-1 ring-primary/10' : ''
      }`}>
      {isPopular && (
        <div className="absolute -top-3 -right-3">
          <Badge variant="secondary" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
            <Star className="h-3 w-3 mr-1 fill-current" />
            {badge || "Popular"}
          </Badge>
        </div>
      )}

      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              {icon}
            </div>
            <CardTitle className="text-xl">{title}</CardTitle>
          </div>
        </div>
        <CardDescription className="text-base mt-2">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        <ul className="space-y-3 mb-6">
          {features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
          {features.length > 3 && (
            <li className="text-sm text-muted-foreground">
              +{features.length - 3} more features
            </li>
          )}
        </ul>

        {price && (
          <div className="mb-4">
            <span className="text-lg font-semibold text-foreground">{price}</span>
          </div>
        )}

        <Button
          className="w-full"
          onClick={() => onSelect(id)}
          variant={isPopular ? "default" : "outline"}
        >
          Explore Service
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  )
}

// Feature Card Component
function FeatureCard({ title, description, icon }: Feature) {
  return (
    <div className="text-center group">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl text-primary mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}