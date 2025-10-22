// app/privacy/page.tsx
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LucideIcon, Search, Shield, Lock, Eye, FileText, Database, Globe, Users, Calendar, ArrowRight, CheckCircle, AlertTriangle, Info } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Privacy & Data Protection
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Your privacy matters to us. Explore our comprehensive privacy policies, data protection measures,
              and compliance documentation to understand how we protect your information.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search privacy documents..."
                  className="pl-10 pr-4 py-3 text-lg"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">GDPR</div>
                <div className="text-sm text-muted-foreground">Compliant</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">CCPA</div>
                <div className="text-sm text-muted-foreground">Compliant</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">ISO</div>
                <div className="text-sm text-muted-foreground">27001</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">SOC 2</div>
                <div className="text-sm text-muted-foreground">Type II</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Documents Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Privacy Documents</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive documentation covering all aspects of data protection and privacy compliance
              </p>
            </div>

            {/* Document Categories */}
            <div className="space-y-12">
              {/* Core Privacy Policies */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-blue-600" />
                  Core Privacy Policies
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {privacyDocuments.core.map((doc) => (
                    <PrivacyDocumentCard key={doc.id} document={doc} />
                  ))}
                </div>
              </div>

              {/* Compliance & Regulations */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Globe className="h-6 w-6 text-green-600" />
                  Compliance & Regulations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {privacyDocuments.compliance.map((doc) => (
                    <PrivacyDocumentCard key={doc.id} document={doc} />
                  ))}
                </div>
              </div>

              {/* Data Security */}
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <Lock className="h-6 w-6 text-purple-600" />
                  Data Security & Processing
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {privacyDocuments.security.map((doc) => (
                    <PrivacyDocumentCard key={doc.id} document={doc} />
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
            <h2 className="text-3xl font-bold text-center mb-12">Recent Privacy Updates</h2>
            <div className="space-y-6">
              {recentUpdates.map((update, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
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
                            <FileText className="h-4 w-4" />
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

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Privacy FAQ</h2>
              <p className="text-xl text-muted-foreground">
                Common questions about our privacy practices and data protection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {privacyFAQs.map((faq, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-start gap-3">
                      <Info className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" />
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
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Questions About Privacy?</h2>
            <p className="text-muted-foreground mb-8">
              Our privacy team is here to help. Contact us for any questions about your data or our privacy practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  <Users className="h-4 w-4 mr-2" />
                  Contact Privacy Team
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/support">
                  <Eye className="h-4 w-4 mr-2" />
                  View Data Rights
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Privacy Document Card Component
interface PrivacyDocumentCardProps {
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
  }
}

function PrivacyDocumentCard({ document }: PrivacyDocumentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <document.icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">
              <Link
                href={`/privacy/${document.slug}`}
                className="hover:text-blue-600 transition-colors"
              >
                {document.title}
              </Link>
            </CardTitle>
            <p className="text-sm text-muted-foreground mb-3">{document.description}</p>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-xs">{document.category}</Badge>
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
            <Link href={`/privacy/${document.slug}`}>
              Read More
              <ArrowRight className="h-3 w-3 ml-1" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Privacy Documents Data
const privacyDocuments = {
  core: [
    {
      id: "privacy-policy",
      slug: "privacy-policy",
      title: "Privacy Policy",
      description: "Complete overview of how we collect, use, and protect your personal information",
      category: "Core Privacy",
      version: "2.4",
      lastUpdated: "2025-10-15",
      icon: Shield,
      compliance: ["GDPR", "CCPA"]
    },
    {
      id: "data-processing-agreement",
      slug: "data-processing-agreement",
      title: "Data Processing Agreement",
      description: "Legal agreement for processing personal data on behalf of our customers",
      category: "Legal",
      version: "1.8",
      lastUpdated: "2025-10-10",
      icon: FileText,
      compliance: ["GDPR"]
    },
    {
      id: "cookie-policy",
      slug: "cookie-policy",
      title: "Cookie Policy",
      description: "Information about our use of cookies and tracking technologies",
      category: "Tracking",
      version: "1.9",
      lastUpdated: "2025-10-05",
      icon: Database,
      compliance: ["GDPR", "CCPA"]
    }
  ],
  compliance: [
    {
      id: "gdpr-compliance",
      slug: "gdpr-compliance",
      title: "GDPR Compliance Guide",
      description: "Our compliance with the EU General Data Protection Regulation",
      category: "Compliance",
      version: "3.1",
      lastUpdated: "2025-10-12",
      icon: Globe,
      compliance: ["GDPR"]
    },
    {
      id: "ccpa-compliance",
      slug: "ccpa-compliance",
      title: "CCPA Compliance Guide",
      description: "California Consumer Privacy Act compliance and your rights",
      category: "Compliance",
      version: "2.2",
      lastUpdated: "2025-10-08",
      icon: Users,
      compliance: ["CCPA"]
    },
    {
      id: "data-subject-rights",
      slug: "data-subject-rights",
      title: "Data Subject Rights",
      description: "Your rights under privacy laws and how to exercise them",
      category: "Rights",
      version: "1.5",
      lastUpdated: "2025-10-01",
      icon: Eye,
      compliance: ["GDPR", "CCPA"]
    }
  ],
  security: [
    {
      id: "security-policy",
      slug: "security-policy",
      title: "Information Security Policy",
      description: "Our comprehensive approach to data security and protection",
      category: "Security",
      version: "2.7",
      lastUpdated: "2025-10-14",
      icon: Lock,
      compliance: ["ISO 27001", "SOC 2"]
    },
    {
      id: "data-retention-policy",
      slug: "data-retention-policy",
      title: "Data Retention Policy",
      description: "How long we keep your data and when we delete it",
      category: "Retention",
      version: "1.6",
      lastUpdated: "2025-10-03",
      icon: Database,
      compliance: ["GDPR"]
    },
    {
      id: "incident-response-plan",
      slug: "incident-response-plan",
      title: "Incident Response Plan",
      description: "Our procedures for handling data breaches and security incidents",
      category: "Security",
      version: "2.1",
      lastUpdated: "2025-10-07",
      icon: AlertTriangle,
      compliance: ["GDPR", "ISO 27001"]
    }
  ]
}

// Recent Updates Data
const recentUpdates = [
  {
    title: "Enhanced GDPR Compliance Measures",
    description: "Updated our data processing procedures to align with the latest GDPR requirements and improved transparency in data handling practices.",
    type: "Compliance",
    date: "2025-10-15",
    document: "GDPR Compliance Guide",
    icon: CheckCircle
  },
  {
    title: "New Data Subject Rights Portal",
    description: "Launched a comprehensive online portal for users to easily exercise their data protection rights and manage their privacy preferences.",
    type: "Feature",
    date: "2025-10-12",
    document: "Data Subject Rights",
    icon: Users
  },
  {
    title: "Security Infrastructure Upgrade",
    description: "Implemented advanced encryption standards and multi-factor authentication across all data processing systems.",
    type: "Security",
    date: "2025-10-10",
    document: "Security Policy",
    icon: Lock
  },
  {
    title: "Cookie Consent Management Update",
    description: "Enhanced our cookie consent mechanism with granular controls and improved user experience for privacy preferences.",
    type: "Privacy",
    date: "2025-10-08",
    document: "Cookie Policy",
    icon: Database
  }
]

// Privacy FAQ Data
const privacyFAQs = [
  {
    question: "What personal information do you collect?",
    answer: "We collect information you provide directly, usage data from our services, and technical information about your device. This includes name, email, payment information, and how you interact with our platform."
  },
  {
    question: "How do you protect my data?",
    answer: "We use industry-standard encryption, secure data centers, regular security audits, and comply with ISO 27001 and SOC 2 standards. Our security measures include multi-factor authentication and continuous monitoring."
  },
  {
    question: "Can I request deletion of my data?",
    answer: "Yes, you have the right to request deletion of your personal data under GDPR and CCPA. You can submit a request through our Data Subject Rights portal or contact our privacy team directly."
  },
  {
    question: "Do you share my data with third parties?",
    answer: "We only share data with trusted service providers who help us operate our services, and we require them to maintain the same level of protection. We never sell your personal data to third parties."
  },
  {
    question: "How long do you keep my data?",
    answer: "We retain your data only as long as necessary for the purposes outlined in our Data Retention Policy. Most data is kept for 3-7 years depending on the type and legal requirements."
  },
  {
    question: "What are my rights under privacy laws?",
    answer: "You have rights to access, correct, delete, and port your data. You can also object to processing and withdraw consent. Our Data Subject Rights document explains all available rights in detail."
  }
]