// app/about/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Star,
  Users,
  Target,
  Building,
  Award,
  Globe,
  Heart,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight,
  FileText,
  Clock,
  CheckCircle,
  Mail,
  Phone,
  MapPin
} from "lucide-react"

interface AboutDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function AboutDetailPage({ params }: AboutDetailPageProps) {
  const { id } = await params
  const aboutTopic = aboutTopics.find(topic => topic.id === id)

  if (!aboutTopic) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/about" className="hover:text-foreground">About</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{aboutTopic.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden theme-gradient text-white py-16">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 bg-white/10 text-white hover:bg-white/20 border-white/20">
              {aboutTopic.icon}
              {aboutTopic.category.replace('-', ' ').toUpperCase()}
            </Badge>

            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {aboutTopic.title}
            </h1>

            <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
              {aboutTopic.description}
            </p>

            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {aboutTopic.readTime} min read
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-current" />
                {aboutTopic.helpful}% found this helpful
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="insights">Insights</TabsTrigger>
                <TabsTrigger value="contact">Contact</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Overview
                    </CardTitle>
                    <CardDescription>
                      Get a comprehensive understanding of this topic
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {getOverviewContent(aboutTopic.id)}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="details" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Detailed Information
                    </CardTitle>
                    <CardDescription>
                      In-depth details and comprehensive coverage
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {getDetailsContent(aboutTopic.id)}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="insights" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Key Insights & Impact
                    </CardTitle>
                    <CardDescription>
                      What makes this important and its broader implications
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {getInsightsContent(aboutTopic.id)}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contact" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mail className="h-5 w-5" />
                      Get in Touch
                    </CardTitle>
                    <CardDescription>
                      Have questions? We&apos;d love to hear from you
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center p-6 bg-muted/50 rounded-lg">
                        <Mail className="h-8 w-8 mx-auto mb-4 text-primary" />
                        <h3 className="font-semibold mb-2">Email Us</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Send us an email and we&apos;ll respond within 24 hours
                        </p>
                        <Button variant="outline" size="sm">
                          hello@company.com
                        </Button>
                      </div>

                      <div className="text-center p-6 bg-muted/50 rounded-lg">
                        <Phone className="h-8 w-8 mx-auto mb-4 text-primary" />
                        <h3 className="font-semibold mb-2">Call Us</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Speak directly with our team for immediate assistance
                        </p>
                        <Button variant="outline" size="sm">
                          +1 (555) 123-4567
                        </Button>
                      </div>

                      <div className="text-center p-6 bg-muted/50 rounded-lg">
                        <MapPin className="h-8 w-8 mx-auto mb-4 text-primary" />
                        <h3 className="font-semibold mb-2">Visit Us</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          Come to our office for a face-to-face conversation
                        </p>
                        <Button variant="outline" size="sm">
                          View Location
                        </Button>
                      </div>
                    </div>

                    <div className="text-center pt-6 border-t">
                      <p className="text-muted-foreground mb-4">
                        Follow us on social media for the latest updates and insights
                      </p>
                      <div className="flex justify-center gap-4">
                        <Button variant="outline" size="sm">Twitter</Button>
                        <Button variant="outline" size="sm">LinkedIn</Button>
                        <Button variant="outline" size="sm">GitHub</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Related Topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aboutTopics
                .filter(topic => topic.id !== aboutTopic.id && topic.category === aboutTopic.category)
                .slice(0, 3)
                .map((topic) => (
                  <Card key={topic.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <div className="p-1 bg-primary/10 rounded">
                          {topic.icon}
                        </div>
                        <CardTitle className="text-lg">{topic.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {topic.description}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => window.location.href = `/about/${topic.id}`}
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-3 w-3" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Content functions for different tabs
function getOverviewContent(topicId: string) {
  const content = {
    "our-story": (
      <div className="space-y-6">
        <div className="prose max-w-none">
          <h3>From Vision to Reality</h3>
          <p>
            Founded in 2023, our company began with a simple yet powerful vision: to democratize artificial intelligence
            and make it accessible to developers, businesses, and innovators worldwide. What started as a small team
            of passionate AI researchers has grown into a global platform serving thousands of users.
          </p>

          <h4>Key Milestones</h4>
          <ul>
            <li><strong>2023:</strong> Company founded with initial AI research focus</li>
            <li><strong>2024:</strong> Launched beta platform with core AI capabilities</li>
            <li><strong>2025:</strong> Reached 50,000+ users and expanded globally</li>
          </ul>
        </div>

        <div className="bg-primary/5 p-6 rounded-lg">
          <h4 className="font-semibold mb-2">Our Growth Story</h4>
          <Progress value={85} className="mb-2" />
          <p className="text-sm text-muted-foreground">
            From startup to industry leader in just 2 years
          </p>
        </div>
      </div>
    ),
    "mission-vision": (
      <div className="space-y-6">
        <div className="prose max-w-none">
          <h3>Our Mission</h3>
          <p className="text-lg font-medium text-primary">
            To democratize artificial intelligence and empower everyone to build the future.
          </p>

          <h3>Our Vision</h3>
          <p>
            A world where AI enhances human potential, drives innovation, and solves complex challenges
            for the benefit of all humanity.
          </p>

          <h4>Core Values</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <strong>Innovation First</strong>
                <p className="text-sm text-muted-foreground">Always pushing technological boundaries</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <strong>User-Centric</strong>
                <p className="text-sm text-muted-foreground">Designing for real human needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    // Add more content for other topics...
  }

  return content[topicId as keyof typeof content] || (
    <div className="text-center py-8">
      <p className="text-muted-foreground">Detailed content for this topic is being prepared.</p>
    </div>
  )
}

function getDetailsContent(topicId: string) {
  const content = {
    "leadership-team": (
      <div className="space-y-6">
        <div className="prose max-w-none">
          <h3>Executive Leadership</h3>
          <p>
            Our leadership team brings together decades of experience in AI, technology, and business innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle>Jane Smith</CardTitle>
                  <CardDescription>CEO & Co-Founder</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Former AI researcher at leading tech companies with 15+ years in machine learning.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle>John Doe</CardTitle>
                  <CardDescription>CTO & Co-Founder</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Expert in scalable AI systems and distributed computing architectures.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    ),
    // Add more detailed content...
  }

  return content[topicId as keyof typeof content] || (
    <div className="text-center py-8">
      <p className="text-muted-foreground">Detailed information for this topic is coming soon.</p>
    </div>
  )
}

function getInsightsContent(topicId: string) {
  const content = {
    "technology-stack": (
      <div className="space-y-6">
        <div className="prose max-w-none">
          <h3>Why Our Technology Matters</h3>
          <p>
            Our AI platform combines cutting-edge research with practical engineering to deliver
            solutions that work in the real world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
            <h4 className="font-semibold">Performance</h4>
            <p className="text-sm text-muted-foreground">99.9% uptime with sub-second response times</p>
          </div>
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
            <h4 className="font-semibold">Security</h4>
            <p className="text-sm text-muted-foreground">Enterprise-grade security and compliance</p>
          </div>
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <Globe className="h-8 w-8 mx-auto mb-2 text-primary" />
            <h4 className="font-semibold">Scale</h4>
            <p className="text-sm text-muted-foreground">Handles millions of requests daily</p>
          </div>
        </div>
      </div>
    ),
    // Add more insights content...
  }

  return content[topicId as keyof typeof content] || (
    <div className="text-center py-8">
      <p className="text-muted-foreground">Insights for this topic are being developed.</p>
    </div>
  )
}

// About Topics Data (same as in about-section.tsx)
const aboutTopics = [
  {
    id: "our-story",
    title: "Our Story & Journey",
    description: "How we started and evolved into a leading AI platform",
    category: "company",
    icon: <Building className="h-6 w-6" />,
    readTime: 8,
    helpful: 94
  },
  {
    id: "mission-vision",
    title: "Mission, Vision & Values",
    description: "Our guiding principles and commitment to AI innovation",
    category: "vision",
    icon: <Target className="h-6 w-6" />,
    readTime: 6,
    helpful: 91
  },
  {
    id: "leadership-team",
    title: "Leadership & Executive Team",
    description: "Meet the visionaries driving our AI revolution",
    category: "team",
    icon: <Users className="h-6 w-6" />,
    readTime: 10,
    helpful: 89
  },
  {
    id: "technology-stack",
    title: "Our Technology & Innovation",
    description: "The cutting-edge tech powering our AI solutions",
    category: "company",
    icon: <Zap className="h-6 w-6" />,
    readTime: 12,
    helpful: 87
  },
  {
    id: "company-culture",
    title: "Company Culture & Environment",
    description: "Our workplace values and collaborative environment",
    category: "company",
    icon: <Heart className="h-6 w-6" />,
    readTime: 7,
    helpful: 88
  },
  {
    id: "future-roadmap",
    title: "Future Roadmap & Vision",
    description: "Our plans for the future of AI and technology",
    category: "vision",
    icon: <TrendingUp className="h-6 w-6" />,
    readTime: 9,
    helpful: 86
  },
  {
    id: "engineering-team",
    title: "Engineering & Product Teams",
    description: "The talented engineers building our platform",
    category: "team",
    icon: <Award className="h-6 w-6" />,
    readTime: 11,
    helpful: 85
  },
  {
    id: "sustainability-commitment",
    title: "Sustainability & Social Impact",
    description: "Our commitment to ethical AI and environmental responsibility",
    category: "vision",
    icon: <Globe className="h-6 w-6" />,
    readTime: 8,
    helpful: 90
  }
]