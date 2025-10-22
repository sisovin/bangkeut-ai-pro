// app/services/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Check,
  Star,
  Users,
  Shield,
  Zap,
  MessageCircle,
  Video,
  Brain,
  Code,
  ArrowRight,
  Play,
  Download,
  ExternalLink
} from "lucide-react"

// Import services data from services-section.tsx
const services = [
  {
    id: "chatgpt-plus",
    title: "ChatGPT Plus",
    description: "Advanced conversational AI with unlimited access to GPT-4 and image generation capabilities.",
    category: "chat",
    icon: MessageCircle,
    features: [
      "GPT-4 & GPT-4 Turbo Access",
      "Unlimited Conversations",
      "Image Generation (DALL-E 3)",
      "File Upload Support",
      "Web Browsing",
      "Advanced Data Analysis",
      "Custom GPTs Creation",
      "Priority Access to New Features"
    ],
    isPopular: true,
    price: "From $0.28/day",
    badge: "Most Popular",
    longDescription: "Experience the full power of AI conversation with ChatGPT Plus. Get unlimited access to our most advanced AI models, create custom GPTs, generate images with DALL-E 3, and enjoy priority access to new features as they're released.",
    useCases: [
      "Content Creation & Writing",
      "Code Development & Debugging",
      "Research & Analysis",
      "Creative Brainstorming",
      "Language Learning",
      "Business Communication"
    ],
    testimonials: [
      {
        name: "Sarah Johnson",
        role: "Content Creator",
        company: "Digital Media Co.",
        content: "ChatGPT Plus has revolutionized my content creation workflow. The image generation alone saves me hours of work.",
        rating: 5
      },
      {
        name: "Mike Chen",
        role: "Software Developer",
        company: "Tech Startup",
        content: "The code generation capabilities are incredible. It's like having a senior developer available 24/7.",
        rating: 5
      }
    ]
  },
  {
    id: "voice-ai",
    title: "Voice AI",
    description: "Generate realistic speech with our state-of-the-art text-to-speech technology.",
    category: "voice",
    icon: Zap,
    features: [
      "100+ Natural Voices",
      "30+ Languages Supported",
      "Real-time Processing",
      "Custom Voice Cloning",
      "Batch Processing",
      "Emotion Control",
      "Voice Style Customization",
      "High-Quality Audio Output"
    ],
    price: "From $4.00/200K credits",
    longDescription: "Transform text into natural-sounding speech with our advanced Voice AI technology. Choose from over 100 voices in 30+ languages, clone custom voices, and control emotions and speaking styles for truly personalized audio content.",
    useCases: [
      "Audiobook Production",
      "Video Voiceovers",
      "Accessibility Solutions",
      "Language Learning",
      "Podcast Creation",
      "Virtual Assistants"
    ],
    testimonials: [
      {
        name: "Emma Davis",
        role: "Audiobook Producer",
        company: "AudioBooks Inc.",
        content: "The voice quality is indistinguishable from human narration. Our production time has decreased by 80%.",
        rating: 5
      }
    ]
  },
  {
    id: "video-ai",
    title: "VideoAI",
    description: "Create stunning videos from text prompts with our advanced video generation models.",
    category: "video",
    icon: Video,
    features: [
      "Text-to-Video Generation",
      "4K Resolution Output",
      "Multiple Style Presets",
      "Background Removal",
      "Auto Captioning",
      "Custom Duration Control",
      "Batch Video Creation",
      "Advanced Editing Tools"
    ],
    isPopular: true,
    price: "$0.50/day",
    badge: "New",
    longDescription: "Turn your ideas into videos instantly with our cutting-edge VideoAI technology. Generate high-quality videos from simple text prompts, customize styles, and add professional touches like captions and background removal.",
    useCases: [
      "Social Media Content",
      "Marketing Videos",
      "Educational Content",
      "Product Demonstrations",
      "Explainer Videos",
      "Personal Projects"
    ],
    testimonials: [
      {
        name: "Alex Rodriguez",
        role: "Marketing Director",
        company: "Brand Solutions",
        content: "VideoAI has transformed our content creation process. We now produce 10x more video content with the same team.",
        rating: 5
      }
    ]
  },
  {
    id: "ai-labs",
    title: "AI Labs",
    description: "Experiment with cutting-edge AI models and technologies before they're widely available.",
    category: "labs",
    icon: Brain,
    features: [
      "Early Model Access",
      "Experimental Features",
      "Developer Tools",
      "API Sandbox",
      "Community Access",
      "Research Papers",
      "Beta Testing Programs",
      "Innovation Workshops"
    ],
    longDescription: "Be at the forefront of AI innovation with AI Labs. Access experimental models, participate in beta testing, and contribute to the future of AI technology. Perfect for researchers, developers, and AI enthusiasts.",
    useCases: [
      "AI Research",
      "Technology Exploration",
      "Innovation Development",
      "Academic Projects",
      "Startup Prototyping",
      "Future Technology Testing"
    ]
  },
  {
    id: "api-access",
    title: "API Access",
    description: "Integrate our AI services directly into your applications with robust API endpoints.",
    category: "chat",
    icon: Code,
    features: [
      "RESTful API",
      "WebSocket Support",
      "Rate Limiting",
      "Detailed Documentation",
      "24/7 Support",
      "SDK Libraries",
      "Webhook Integration",
      "Advanced Analytics"
    ],
    longDescription: "Seamlessly integrate AI capabilities into your applications with our comprehensive API. Access all our AI services through well-documented endpoints with SDK support for multiple programming languages.",
    useCases: [
      "App Development",
      "Platform Integration",
      "Automation Solutions",
      "Custom AI Applications",
      "Enterprise Systems",
      "IoT Solutions"
    ],
    testimonials: [
      {
        name: "David Kim",
        role: "CTO",
        company: "InnovateTech",
        content: "The API is incredibly reliable and well-documented. Integration took less than a day.",
        rating: 5
      }
    ]
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description: "Custom AI solutions with dedicated support, enhanced security, and SLAs for businesses.",
    category: "labs",
    icon: Shield,
    features: [
      "Dedicated Support",
      "Custom Model Training",
      "Enhanced Security",
      "SLA Guarantees",
      "White-label Solutions",
      "Priority Processing",
      "Custom Integrations",
      "Compliance Support"
    ],
    longDescription: "Enterprise-grade AI solutions designed for businesses that need reliability, security, and customization. Get dedicated support, custom model training, and white-label solutions tailored to your specific needs.",
    useCases: [
      "Large-scale Deployments",
      "Industry-specific Solutions",
      "Compliance Requirements",
      "Custom AI Models",
      "Multi-user Platforms",
      "Business Intelligence"
    ]
  }
]

interface ServicePageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { id: serviceId } = await params
  const service = services.find(s => s.id === serviceId)

  if (!service) {
    notFound()
  }

  const IconComponent = service.icon

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-foreground">Services</Link>
            <span>/</span>
            <span className="text-foreground">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 md:py-24 theme-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                <IconComponent className="h-12 w-12" />
              </div>
              {service.badge && (
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {service.badge}
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {service.title}
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              {service.longDescription || service.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-50 font-semibold px-8">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 px-8">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {service.price && (
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-6 py-3 backdrop-blur-sm">
                <span className="text-2xl font-bold">{service.price}</span>
                <span className="text-blue-200">per month</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <Tabs defaultValue="overview" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="testimonials">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-12">
            {/* Key Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.slice(0, 6).map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Check className="h-8 w-8 text-green-500 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{feature}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Use Cases */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Perfect For
                </CardTitle>
                <CardDescription>
                  Discover how {service.title} can transform your workflow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.useCases?.map((useCase, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{useCase}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                <div className="text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">&lt;100ms</div>
                <div className="text-muted-foreground">Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Support</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">SOC 2</div>
                <div className="text-muted-foreground">Compliant</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="features" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.features.map((feature, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Check className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2">{feature}</h3>
                        <p className="text-muted-foreground text-sm">
                          Advanced feature designed to enhance your AI experience and productivity.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pricing" className="space-y-8">
            <Card className="border-2 border-primary/20">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <div className="text-4xl font-bold text-primary my-4">
                  {service.price || "Contact Sales"}
                </div>
                <CardDescription>
                  {service.price ? "Per month, billed annually" : "Custom pricing for enterprise needs"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500" />
                    <span>{feature}</span>
                  </div>
                ))}
                <Separator className="my-6" />
                <Button className="w-full" size="lg">
                  {service.price ? "Start Free Trial" : "Contact Sales"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="testimonials" className="space-y-8">
            {service.testimonials && service.testimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.testimonials.map((testimonial, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-4 italic">
                        &quot;{testimonial.content}&quot;
                      </p>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Reviews Yet</h3>
                  <p className="text-muted-foreground">
                    Be the first to share your experience with {service.title}
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Related Services */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services
                .filter(s => s.id !== service.id && s.category === service.category)
                .slice(0, 3)
                .map((relatedService) => {
                  const RelatedIcon = relatedService.icon
                  return (
                    <Card key={relatedService.id} className="group hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <RelatedIcon className="h-6 w-6 text-primary" />
                          <CardTitle className="text-lg">{relatedService.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="mb-4">
                          {relatedService.description}
                        </CardDescription>
                        <Button variant="outline" asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                          <Link href={`/services/${relatedService.id}`}>
                            Learn More
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started with {service.title}?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of users already leveraging the power of {service.title} to transform their workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="font-semibold px-8">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8">
              <Download className="mr-2 h-5 w-5" />
              Download Docs
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
