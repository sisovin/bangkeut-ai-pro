// app/terms/page.tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Search,
  FileText,
  Shield,
  Cookie,
  ChevronRight,
  Calendar,
  Download,
  BookOpen
} from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-blue-500/5 to-purple-500/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Legal & Terms
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Important legal documents, terms of service, and policies that govern
              your use of BangkeutAIPro services and platform.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search legal documents..."
                  className="pl-10 pr-4 py-3 text-lg"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <FileText className="h-5 w-5 mr-2" />
                Browse All Documents
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Download className="h-5 w-5 mr-2" />
                Download All
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {categories.map((category) => (
                <Card key={category.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <category.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{category.title}</CardTitle>
                    </div>
                    <p className="text-muted-foreground">{category.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.documents.map((doc) => (
                        <Link
                          key={doc.id}
                          href={`/terms/${doc.slug}`}
                          className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                            <div>
                              <span className="font-medium group-hover:text-primary transition-colors">
                                {doc.title}
                              </span>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {doc.version}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  Updated {doc.lastUpdated}
                                </span>
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recent Updates */}
            <Card className="mb-16">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUpdates.map((update, index) => (
                    <div key={update.id}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Link
                            href={`/terms/${update.slug}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {update.title}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            {update.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>Version {update.version}</span>
                            <span>Updated {update.lastUpdated}</span>
                            <Badge variant="outline" className="text-xs">
                              {update.category}
                            </Badge>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/terms/${update.slug}`}>
                            View
                          </Link>
                        </Button>
                      </div>
                      {index < recentUpdates.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="space-y-2">
                      <h4 className="font-medium">{faq.question}</h4>
                      <p className="text-sm text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Legal Assistance?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            If you have questions about our terms, policies, or need legal clarification,
            our team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Contact Legal Team
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              <Download className="h-5 w-5 mr-2" />
              Download All Terms
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

// Categories and Documents Data
const categories = [
  {
    id: "service-terms",
    title: "Service Terms",
    description: "Core terms governing the use of our services and platform",
    icon: FileText,
    documents: [
      {
        id: "terms-of-service",
        title: "Terms of Service",
        slug: "terms-of-service",
        version: "2.1",
        lastUpdated: "Oct 2025"
      },
      {
        id: "acceptable-use-policy",
        title: "Acceptable Use Policy",
        slug: "acceptable-use-policy",
        version: "1.8",
        lastUpdated: "Sep 2025"
      },
      {
        id: "service-level-agreement",
        title: "Service Level Agreement",
        slug: "service-level-agreement",
        version: "3.2",
        lastUpdated: "Aug 2025"
      }
    ]
  },
  {
    id: "privacy-security",
    title: "Privacy & Security",
    description: "How we protect and handle your personal information",
    icon: Shield,
    documents: [
      {
        id: "privacy-policy",
        title: "Privacy Policy",
        slug: "privacy-policy",
        version: "2.4",
        lastUpdated: "Oct 2025"
      },
      {
        id: "data-processing-agreement",
        title: "Data Processing Agreement",
        slug: "data-processing-agreement",
        version: "1.5",
        lastUpdated: "Sep 2025"
      },
      {
        id: "security-policy",
        title: "Information Security Policy",
        slug: "security-policy",
        version: "2.0",
        lastUpdated: "Jul 2025"
      }
    ]
  },
  {
    id: "cookies-compliance",
    title: "Cookies & Compliance",
    description: "Cookie usage and regulatory compliance documents",
    icon: Cookie,
    documents: [
      {
        id: "cookie-policy",
        title: "Cookie Policy",
        slug: "cookie-policy",
        version: "1.9",
        lastUpdated: "Oct 2025"
      },
      {
        id: "gdpr-compliance",
        title: "GDPR Compliance",
        slug: "gdpr-compliance",
        version: "2.1",
        lastUpdated: "Sep 2025"
      },
      {
        id: "ccpa-compliance",
        title: "CCPA Compliance",
        slug: "ccpa-compliance",
        version: "1.7",
        lastUpdated: "Aug 2025"
      }
    ]
  }
]

const recentUpdates = [
  {
    id: "terms-of-service",
    title: "Terms of Service",
    slug: "terms-of-service",
    description: "Updated AI service usage terms and API rate limiting policies",
    version: "2.1",
    lastUpdated: "Oct 15, 2025",
    category: "Service Terms"
  },
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    slug: "privacy-policy",
    description: "Enhanced data retention policies and user consent mechanisms",
    version: "2.4",
    lastUpdated: "Oct 10, 2025",
    category: "Privacy"
  },
  {
    id: "cookie-policy",
    title: "Cookie Policy",
    slug: "cookie-policy",
    description: "Updated cookie consent and tracking preferences",
    version: "1.9",
    lastUpdated: "Oct 5, 2025",
    category: "Cookies"
  },
  {
    id: "acceptable-use-policy",
    title: "Acceptable Use Policy",
    slug: "acceptable-use-policy",
    description: "Clarified AI content generation guidelines and restrictions",
    version: "1.8",
    lastUpdated: "Sep 28, 2025",
    category: "Service Terms"
  }
]

const faqs = [
  {
    question: "How often are these terms updated?",
    answer: "We review and update our terms regularly to ensure they remain current with technological advancements and legal requirements."
  },
  {
    question: "Do I need to agree to all terms?",
    answer: "Yes, using our services requires acceptance of our Terms of Service and Privacy Policy. Some services may have additional terms."
  },
  {
    question: "How can I contact you about these terms?",
    answer: "You can reach our legal team through the contact form or email us at legal@bangkeutaipro.com for any questions or concerns."
  },
  {
    question: "Are these terms legally binding?",
    answer: "Yes, these terms constitute a legally binding agreement between you and BangkeutAIPro when you use our services."
  },
  {
    question: "What happens if I violate these terms?",
    answer: "Violation of our terms may result in suspension or termination of your account, depending on the severity of the violation."
  },
  {
    question: "Can I request a copy of these terms?",
    answer: "Yes, you can download PDF versions of all our legal documents from this page or request physical copies if needed."
  }
]