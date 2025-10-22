// components/support-section.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  HelpCircle,
  MessageSquare,
  BookOpen,
  Users,
  CheckCircle,
  FileText,
  Star,
  ArrowRight,
  Clock
} from "lucide-react"

interface SupportSectionProps {
  onSupportSelect?: (supportId: string) => void
}

export function SupportSection({ onSupportSelect }: SupportSectionProps) {
  const [activeTab, setActiveTab] = useState("all")
  const router = useRouter()

  const handleSupportSelect = (supportId: string) => {
    // Call the optional prop callback if provided
    onSupportSelect?.(supportId)
    // Navigate to the support detail page
    router.push(`/support/${supportId}`)
  }

  const filteredSupport = activeTab === "all"
    ? supportTopics
    : supportTopics.filter(topic => topic.category === activeTab)

  return (
    <section id="support" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            <HelpCircle className="h-3 w-3 mr-1 fill-current" />
            Support Topics
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Popular{" "}
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Help Topics
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find answers to frequently asked questions and get step-by-step guidance
            for common issues and tasks.
          </p>
        </div>

        {/* Support Categories Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="all">All Topics</TabsTrigger>
            <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
            <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Support Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredSupport.map((topic) => (
            <SupportCard
              key={topic.id}
              {...topic}
              onSelect={handleSupportSelect}
            />
          ))}
        </div>

        {/* Support Benefits Section */}
        <div className="bg-muted/50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Choose Our Support?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our support system is designed for speed, reliability, and comprehensive coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportBenefits.map((benefit, index) => (
              <SupportBenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Need More Help?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Can&apos;t find what you&apos;re looking for? Our support team is ready to assist you personally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-50">
                Contact Support
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                <MessageSquare className="mr-2 h-4 w-4" />
                Live Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Support Card Component
function SupportCard({
  id,
  title,
  description,
  category,
  icon,
  readTime,
  helpful,
  badge,
  onSelect
}: SupportTopic & { onSelect: (id: string) => void }) {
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
          Read Article
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

// Support Benefit Card Component
function SupportBenefitCard({ title, description, icon }: SupportBenefit) {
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
interface SupportTopic {
  id: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  readTime: number
  helpful: number
  badge?: string
}

interface SupportBenefit {
  title: string
  description: string
  icon: React.ReactNode
}

// Support Benefits Data
const supportBenefits = [
  {
    title: "24/7 Support",
    description: "Round-the-clock assistance whenever you need it",
    icon: <CheckCircle className="h-5 w-5" />
  },
  {
    title: "Expert Help",
    description: "Get answers from our experienced support team",
    icon: <Users className="h-5 w-5" />
  },
  {
    title: "Quick Resolution",
    description: "Fast response times and efficient problem solving",
    icon: <Clock className="h-5 w-5" />
  },
  {
    title: "Comprehensive",
    description: "Complete coverage of all our products and services",
    icon: <FileText className="h-5 w-5" />
  }
]

// Support Topics Data
const supportTopics: SupportTopic[] = [
  {
    id: "getting-started-guide",
    title: "Getting Started with Our Platform",
    description: "Complete guide to setting up your account and first API integration",
    category: "getting-started",
    icon: <BookOpen className="h-6 w-6" />,
    readTime: 10,
    helpful: 95,
    badge: "Most Popular"
  },
  {
    id: "api-authentication",
    title: "API Authentication & Security",
    description: "Learn how to securely authenticate your API requests",
    category: "getting-started",
    icon: <CheckCircle className="h-6 w-6" />,
    readTime: 8,
    helpful: 92
  },
  {
    id: "rate-limits",
    title: "Understanding Rate Limits",
    description: "How to work with API rate limits and best practices",
    category: "troubleshooting",
    icon: <Clock className="h-6 w-6" />,
    readTime: 6,
    helpful: 88
  },
  {
    id: "error-handling",
    title: "API Error Handling Guide",
    description: "Comprehensive guide to handling API errors and exceptions",
    category: "troubleshooting",
    icon: <HelpCircle className="h-6 w-6" />,
    readTime: 12,
    helpful: 90,
    badge: "Essential"
  },
  {
    id: "account-verification",
    title: "Account Verification Process",
    description: "Step-by-step guide to verify your account and unlock features",
    category: "account",
    icon: <Users className="h-6 w-6" />,
    readTime: 5,
    helpful: 87
  },
  {
    id: "billing-management",
    title: "Managing Your Billing & Subscription",
    description: "How to update payment methods, view invoices, and manage subscriptions",
    category: "account",
    icon: <FileText className="h-6 w-6" />,
    readTime: 7,
    helpful: 89
  },
  {
    id: "webhook-setup",
    title: "Setting Up Webhooks",
    description: "Configure webhooks to receive real-time notifications from our APIs",
    category: "getting-started",
    icon: <MessageSquare className="h-6 w-6" />,
    readTime: 9,
    helpful: 85
  },
  {
    id: "sdk-installation",
    title: "SDK Installation & Setup",
    description: "Install and configure our SDKs for popular programming languages",
    category: "getting-started",
    icon: <BookOpen className="h-6 w-6" />,
    readTime: 11,
    helpful: 91
  }
]