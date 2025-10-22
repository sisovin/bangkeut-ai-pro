// components/about-section.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Target,
  Award,
  Globe,
  Heart,
  Zap,
  Shield,
  TrendingUp,
  Star,
  ArrowRight,
  Clock,
  Building
} from "lucide-react"

interface AboutSectionProps {
  onAboutSelect?: (aboutId: string) => void
}

export function AboutSection({ onAboutSelect }: AboutSectionProps) {
  const [activeTab, setActiveTab] = useState("all")
  const router = useRouter()

  const handleAboutSelect = (aboutId: string) => {
    // Call the optional prop callback if provided
    onAboutSelect?.(aboutId)
    // Navigate to the about detail page
    router.push(`/about/${aboutId}`)
  }

  const filteredAbout = activeTab === "all"
    ? aboutTopics
    : aboutTopics.filter(topic => topic.category === activeTab)

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <Building className="h-3 w-3 mr-1 fill-current" />
            Company Insights
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Learn More About{" "}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Our Company
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our story, meet our team, and understand our vision for the future of AI.
          </p>
        </div>

        {/* About Categories Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Topics</TabsTrigger>
            <TabsTrigger value="company">Company</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="vision">Vision</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* About Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredAbout.map((topic) => (
            <AboutCard
              key={topic.id}
              {...topic}
              onSelect={handleAboutSelect}
            />
          ))}
        </div>

        {/* Company Benefits Section */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Choose Our Platform?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with human-centered design to deliver exceptional AI solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyBenefits.map((benefit, index) => (
              <CompanyBenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of developers and businesses who trust our AI platform to power their innovations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-50">
                Start Building
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <Users className="mr-2 h-4 w-4" />
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// About Card Component
function AboutCard({
  id,
  title,
  description,
  category,
  icon,
  readTime,
  helpful,
  badge,
  onSelect
}: AboutTopic & { onSelect: (id: string) => void }) {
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
          <Badge variant="outline" className="text-xs">
            {category.replace('-', ' ').toUpperCase()}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-3 w-3 fill-current" />
            {helpful}% helpful
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            {readTime} min read
          </div>
        </div>

        <Button
          onClick={() => onSelect(id)}
          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
          variant="outline"
        >
          Learn More
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

// Company Benefit Card Component
function CompanyBenefitCard({ title, description, icon }: CompanyBenefit) {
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

// Types
interface AboutTopic {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  readTime: number
  helpful: number
  badge?: string
}

interface CompanyBenefit {
  title: string
  description: string
  icon: React.ReactNode
}

// Company Benefits Data
const companyBenefits = [
  {
    title: "Enterprise Security",
    description: "Bank-grade security with SOC 2 compliance",
    icon: <Shield className="h-5 w-5" />
  },
  {
    title: "Global Scale",
    description: "Infrastructure that scales with your business",
    icon: <Globe className="h-5 w-5" />
  },
  {
    title: "Expert Support",
    description: "24/7 support from AI specialists",
    icon: <Users className="h-5 w-5" />
  },
  {
    title: "Innovation Focus",
    description: "Continuous updates with latest AI advancements",
    icon: <Zap className="h-5 w-5" />
  }
]

// About Topics Data
const aboutTopics: AboutTopic[] = [
  {
    id: "our-story",
    title: "Our Story & Journey",
    description: "How we started and evolved into a leading AI platform",
    category: "company",
    icon: <Building className="h-6 w-6" />,
    readTime: 8,
    helpful: 94,
    badge: "Most Popular"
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
    helpful: 89,
    badge: "Executive Team"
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