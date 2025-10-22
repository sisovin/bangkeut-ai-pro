// app/cookie/page.tsx
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { LucideIcon, Search, Cookie, Settings, BarChart3, Target, Shield, Database, Globe, Calendar, ArrowRight, AlertTriangle, Info, Eye, EyeOff } from "lucide-react"

export default function CookiePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Cookie className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
              Cookie Policy & Consent Management
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Understand how we use cookies and tracking technologies to enhance your experience.
              Manage your privacy preferences and control your data.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search cookie policies..."
                  className="pl-10 pr-4 py-3 text-lg"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">GDPR</div>
                <div className="text-sm text-muted-foreground">Compliant</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">CCPA</div>
                <div className="text-sm text-muted-foreground">Compliant</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">ePrivacy</div>
                <div className="text-sm text-muted-foreground">Directive</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">Consent</div>
                <div className="text-sm text-muted-foreground">Management</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Documents Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Cookie Documentation</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive documentation covering all aspects of cookie usage, consent management,
                and tracking technologies on our platform.
              </p>
            </div>

            {/* Document Categories */}
            <div className="space-y-12">
              {/* Core Cookie Policies */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Cookie className="h-6 w-6 text-orange-600" />
                  Core Cookie Policies
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cookieDocuments.core.map((doc) => (
                    <CookieDocumentCard key={doc.id} document={doc} />
                  ))}
                </div>
              </div>

              {/* Cookie Types */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Settings className="h-6 w-6 text-blue-600" />
                  Cookie Types & Categories
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cookieDocuments.types.map((doc) => (
                    <CookieDocumentCard key={doc.id} document={doc} />
                  ))}
                </div>
              </div>

              {/* Consent & Management */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-green-600" />
                  Consent & Privacy Management
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cookieDocuments.consent.map((doc) => (
                    <CookieDocumentCard key={doc.id} document={doc} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Updates Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Recent Cookie Updates</h2>
            <div className="space-y-6">
              {recentUpdates.map((update, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <update.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg">{update.title}</h3>
                          <Badge variant="outline">{update.type}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-3">{update.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {update.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Cookie className="h-4 w-4" />
                            {update.document}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cookie Settings Preview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Cookie Consent Management</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Take control of your cookie preferences with our comprehensive consent management system.
              </p>
            </div>

            {/* Cookie Settings Preview Card */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Your Cookie Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Essential Cookies */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                        <span className="font-medium">Essential Cookies</span>
                      </div>
                      <Badge variant="secondary">Always Active</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Required for website functionality and security.
                    </p>
                  </div>

                  {/* Analytics Cookies */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span className="font-medium">Analytics Cookies</span>
                      </div>
                      <Badge variant="outline">Optional</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Help us understand how visitors use our website.
                    </p>
                  </div>

                  {/* Marketing Cookies */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                        <span className="font-medium">Marketing Cookies</span>
                      </div>
                      <Badge variant="outline">Optional</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Used to deliver relevant advertisements.
                    </p>
                  </div>

                  {/* Functional Cookies */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                        <span className="font-medium">Functional Cookies</span>
                      </div>
                      <Badge variant="outline">Optional</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Remember your preferences and settings.
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg">
                    <Settings className="h-4 w-4 mr-2" />
                    Manage Cookie Settings
                  </Button>
                  <Button variant="outline" size="lg">
                    <Eye className="h-4 w-4 mr-2" />
                    View Detailed Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Cookie FAQ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {cookieFAQs.map((faq, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-orange-600 mt-1 flex-shrink-0" />
                      {faq.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Questions About Cookies?</h2>
            <p className="text-muted-foreground mb-8">
              Our privacy team is here to help with any questions about our cookie usage and your privacy preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  <Cookie className="h-4 w-4 mr-2" />
                  Contact Privacy Team
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/privacy">
                  <Shield className="h-4 w-4 mr-2" />
                  View Privacy Policy
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Cookie Document Card Component
interface CookieDocumentCardProps {
  document: {
    id: string
    slug: string
    title: string
    description: string
    category: string
    version: string
    lastUpdated: string
    icon: LucideIcon
    compliance?: string[]
    cookieType?: string
  }
}

function CookieDocumentCard({ document }: CookieDocumentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-xl flex items-center justify-center">
            <document.icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">
              <Link
                href={`/cookie/${document.slug}`}
                className="hover:text-orange-600 transition-colors"
              >
                {document.title}
              </Link>
            </CardTitle>
            <p className="text-sm text-muted-foreground mb-3">{document.description}</p>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-xs">{document.category}</Badge>
              {document.cookieType && (
                <Badge variant="secondary" className="text-xs">{document.cookieType}</Badge>
              )}
              <span className="text-xs text-muted-foreground">v{document.version}</span>
            </div>
            {document.compliance && (
              <div className="flex flex-wrap gap-1">
                {document.compliance.map((cert) => (
                  <Badge key={cert} variant="secondary" className="text-xs">
                    {cert}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Updated {document.lastUpdated}
          </span>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/cookie/${document.slug}`}>
              Read More
              <ArrowRight className="h-3 w-3 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Cookie Documents Data
const cookieDocuments = {
  core: [
    {
      id: "cookie-policy",
      slug: "cookie-policy",
      title: "Cookie Policy",
      description: "Complete overview of our cookie usage and your consent rights",
      category: "Core Policy",
      version: "1.9",
      lastUpdated: "2025-10-15",
      icon: Cookie,
      compliance: ["GDPR", "CCPA"]
    },
    {
      id: "consent-management",
      slug: "consent-management",
      title: "Consent Management Policy",
      description: "How we obtain, manage, and respect your cookie consent preferences",
      category: "Consent",
      version: "2.1",
      lastUpdated: "2025-10-12",
      icon: Settings,
      compliance: ["GDPR", "ePrivacy"]
    },
    {
      id: "cookie-settings-guide",
      slug: "cookie-settings-guide",
      title: "Cookie Settings Guide",
      description: "Step-by-step guide to managing your cookie preferences",
      category: "User Guide",
      version: "1.5",
      lastUpdated: "2025-10-08",
      icon: Eye,
      compliance: ["GDPR"]
    }
  ],
  types: [
    {
      id: "essential-cookies",
      slug: "essential-cookies",
      title: "Essential Cookies",
      description: "Strictly necessary cookies for website functionality",
      category: "Cookie Types",
      version: "1.2",
      lastUpdated: "2025-10-10",
      icon: Shield,
      compliance: ["GDPR"],
      cookieType: "Essential"
    },
    {
      id: "analytics-cookies",
      slug: "analytics-cookies",
      title: "Analytics Cookies",
      description: "Cookies that help us understand website usage and performance",
      category: "Cookie Types",
      version: "1.7",
      lastUpdated: "2025-10-05",
      icon: BarChart3,
      compliance: ["GDPR", "CCPA"],
      cookieType: "Analytics"
    },
    {
      id: "marketing-cookies",
      slug: "marketing-cookies",
      title: "Marketing Cookies",
      description: "Cookies used for advertising and marketing purposes",
      category: "Cookie Types",
      version: "1.8",
      lastUpdated: "2025-10-03",
      icon: Target,
      compliance: ["GDPR", "CCPA"],
      cookieType: "Marketing"
    },
    {
      id: "functional-cookies",
      slug: "functional-cookies",
      title: "Functional Cookies",
      description: "Cookies that remember your preferences and settings",
      category: "Cookie Types",
      version: "1.4",
      lastUpdated: "2025-10-01",
      icon: Settings,
      compliance: ["GDPR"],
      cookieType: "Functional"
    },
    {
      id: "third-party-cookies",
      slug: "third-party-cookies",
      title: "Third-Party Cookies",
      description: "Cookies set by third-party services and partners",
      category: "Cookie Types",
      version: "1.6",
      lastUpdated: "2025-09-28",
      icon: Globe,
      compliance: ["GDPR", "CCPA"],
      cookieType: "Third-Party"
    },
    {
      id: "tracking-cookies",
      slug: "tracking-cookies",
      title: "Tracking & Advertising Cookies",
      description: "Cookies used for user tracking and personalized advertising",
      category: "Cookie Types",
      version: "2.0",
      lastUpdated: "2025-09-25",
      icon: Eye,
      compliance: ["GDPR", "CCPA"],
      cookieType: "Tracking"
    }
  ],
  consent: [
    {
      id: "cookie-consent-framework",
      slug: "cookie-consent-framework",
      title: "Cookie Consent Framework",
      description: "Technical implementation of our cookie consent management system",
      category: "Technical",
      version: "2.3",
      lastUpdated: "2025-10-14",
      icon: Database,
      compliance: ["GDPR", "ePrivacy"]
    },
    {
      id: "opt-out-procedures",
      slug: "opt-out-procedures",
      title: "Cookie Opt-Out Procedures",
      description: "How to opt-out of non-essential cookies and tracking",
      category: "User Rights",
      version: "1.9",
      lastUpdated: "2025-10-07",
      icon: EyeOff,
      compliance: ["GDPR", "CCPA"]
    },
    {
      id: "consent-withdrawal",
      slug: "consent-withdrawal",
      title: "Consent Withdrawal Guide",
      description: "How to withdraw your cookie consent and manage preferences",
      category: "User Rights",
      version: "1.3",
      lastUpdated: "2025-09-30",
      icon: AlertTriangle,
      compliance: ["GDPR"]
    }
  ]
}

// Recent Updates Data
const recentUpdates = [
  {
    title: "Enhanced Cookie Consent Banner",
    description: "Updated our cookie consent interface with clearer options and better user experience for managing privacy preferences.",
    type: "Feature",
    date: "2025-10-15",
    document: "Consent Management Policy",
    icon: Settings
  },
  {
    title: "New Third-Party Cookie Controls",
    description: "Implemented granular controls for third-party cookies with improved transparency about data sharing partners.",
    type: "Privacy",
    date: "2025-10-12",
    document: "Third-Party Cookies",
    icon: Globe
  },
  {
    title: "Marketing Cookie Opt-Out Enhancement",
    description: "Streamlined the opt-out process for marketing cookies with one-click controls and immediate effect.",
    type: "Compliance",
    date: "2025-10-10",
    document: "Marketing Cookies",
    icon: Target
  },
  {
    title: "Analytics Cookie Performance Update",
    description: "Optimized analytics cookie implementation for better performance and reduced page load impact.",
    type: "Technical",
    date: "2025-10-08",
    document: "Analytics Cookies",
    icon: BarChart3
  }
]

// Cookie FAQ Data
const cookieFAQs = [
  {
    question: "What are cookies and why do you use them?",
    answer: "Cookies are small text files stored on your device that help websites function properly and provide personalized experiences. We use them for essential functionality, analytics, and to deliver relevant content."
  },
  {
    question: "How can I control my cookie preferences?",
    answer: "You can manage your cookie preferences through our cookie consent banner, privacy settings panel, or browser settings. We respect your choices and provide easy ways to opt-out of non-essential cookies."
  },
  {
    question: "What happens if I disable cookies?",
    answer: "Essential cookies cannot be disabled as they're required for website functionality. Disabling other cookies may affect your experience, such as remembering preferences or seeing personalized content."
  },
  {
    question: "Do you use third-party cookies?",
    answer: "Yes, we use third-party cookies from trusted partners for analytics, advertising, and social media integration. All third-party cookies are subject to the same consent and privacy standards."
  },
  {
    question: "How long do cookies last?",
    answer: "Session cookies expire when you close your browser, while persistent cookies remain until their expiration date or when deleted. Essential cookies typically last longer for functionality."
  },
  {
    question: "Can I withdraw my cookie consent?",
    answer: "Yes, you can withdraw consent at any time through our cookie settings or by clearing cookies in your browser. We'll respect your new preferences immediately."
  }
]