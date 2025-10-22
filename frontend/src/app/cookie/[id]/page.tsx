// app/cookie/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Calendar,
  Download,
  Share2,
  Bookmark,
  FileText,
  ExternalLink,
  Printer,
  Cookie,
  Settings,
  BarChart3,
  Target,
  Shield,
  Database,
  Globe,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

interface CookieDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function CookieDetailPage({ params }: CookieDetailPageProps) {
  const { id } = await params
  const cookieDoc = cookieDocuments.find(doc => doc.slug === id)

  if (!cookieDoc) {
    notFound()
  }

  const formattedDate = new Date(cookieDoc.lastUpdated).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/cookie" className="hover:text-foreground">Cookie</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{cookieDoc.title}</span>
          </nav>
        </div>
      </div>

      {/* Header Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/cookie">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cookie Policies
              </Button>
            </Link>

            {/* Document Header */}
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              {/* Document Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-xl flex items-center justify-center">
                  <cookieDoc.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Document Details */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{cookieDoc.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">{cookieDoc.description}</p>

                {/* Document Meta */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{cookieDoc.category}</Badge>
                  </div>
                  {cookieDoc.cookieType && (
                    <div className="flex items-center gap-2">
                      <Cookie className="h-5 w-5 text-orange-600" />
                      <Badge variant="secondary">{cookieDoc.cookieType}</Badge>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>Last updated: {formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <span>Version {cookieDoc.version}</span>
                  </div>
                </div>

                {/* Compliance Badges */}
                {cookieDoc.compliance && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {cookieDoc.compliance.map((cert) => (
                      <Badge key={cert} variant="secondary" className="text-sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {cert} Compliant
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Cookie Type Info */}
                {cookieDoc.cookieType && (
                  <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <cookieDoc.icon className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-orange-900 dark:text-orange-100">
                          {cookieDoc.cookieType} Cookies
                        </h3>
                        <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">
                          {getCookieTypeDescription(cookieDoc.cookieType)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button size="lg">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                  <Button variant="outline" size="lg">
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                  <Button variant="outline" size="lg">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button variant="outline" size="lg">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Table of Contents - Sidebar */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Table of Contents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <nav className="space-y-2">
                      {cookieDoc.tableOfContents.map((item, index) => (
                        <a
                          key={index}
                          href={`#${item.id}`}
                          className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </CardContent>
                </Card>

                {/* Document Info */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">Document Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Effective Date:</span>
                      <span>{formattedDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Version:</span>
                      <span>{cookieDoc.version}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Category:</span>
                      <span>{cookieDoc.category}</span>
                    </div>
                    {cookieDoc.cookieType && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Type:</span>
                        <span>{cookieDoc.cookieType}</span>
                      </div>
                    )}
                    {cookieDoc.compliance && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Compliance:</span>
                        <span>{cookieDoc.compliance.join(', ')}</span>
                      </div>
                    )}
                    <Button variant="outline" size="sm" className="w-full mt-4">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View History
                    </Button>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" size="sm" className="w-full">
                      <Settings className="h-4 w-4 mr-2" />
                      Manage Preferences
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <EyeOff className="h-4 w-4 mr-2" />
                      Opt-Out Options
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <Cookie className="h-4 w-4 mr-2" />
                      Cookie Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card>
                  <CardContent className="p-8">
                    <div className="prose prose-lg max-w-none">
                      {getDocumentContent(cookieDoc.id)}
                    </div>

                    {/* Document Footer */}
                    <div className="mt-12 pt-8 border-t">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            This document was last updated on {formattedDate}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Version {cookieDoc.version} | {cookieDoc.category}
                            {cookieDoc.cookieType && ` | ${cookieDoc.cookieType} Cookies`}
                            {cookieDoc.compliance && ` | ${cookieDoc.compliance.join(', ')} Compliant`}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          <Button variant="outline" size="sm">
                            <Printer className="h-4 w-4 mr-2" />
                            Print
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Related Documents */}
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-6">Related Cookie Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cookieDocuments
                      .filter(doc => doc.id !== cookieDoc.id && doc.category === cookieDoc.category)
                      .slice(0, 4)
                      .map((relatedDoc) => (
                        <Card key={relatedDoc.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <relatedDoc.icon className="h-8 w-8 text-primary mt-1" />
                              <div className="flex-1">
                                <Link
                                  href={`/cookie/${relatedDoc.slug}`}
                                  className="font-semibold hover:text-primary transition-colors"
                                >
                                  {relatedDoc.title}
                                </Link>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {relatedDoc.description}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="outline" className="text-xs">
                                    v{relatedDoc.version}
                                  </Badge>
                                  {relatedDoc.cookieType && (
                                    <Badge variant="secondary" className="text-xs">
                                      {relatedDoc.cookieType}
                                    </Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground">
                                    Updated {relatedDoc.lastUpdated}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper function for cookie type descriptions
function getCookieTypeDescription(cookieType: string): string {
  const descriptions = {
    "Essential": "Required for the website to function properly and cannot be disabled.",
    "Analytics": "Help us understand how visitors interact with our website to improve performance.",
    "Marketing": "Used to deliver personalized advertisements and track campaign effectiveness.",
    "Functional": "Remember your preferences and settings to enhance your browsing experience.",
    "Third-Party": "Set by trusted third-party services to provide additional functionality.",
    "Tracking": "Monitor user behavior across websites for advertising and analytics purposes."
  }
  return descriptions[cookieType as keyof typeof descriptions] || "Cookie type description not available."
}

// Document content functions
function getDocumentContent(documentId: string) {
  const content = {
    "cookie-policy": (
      <div>
        <h2 id="introduction">1. Introduction</h2>
        <p>
          This Cookie Policy explains how BangkeutAIPro uses cookies and similar technologies
          on our website and services. Cookies are small text files that are stored on your
          device when you visit our website.
        </p>

        <h2 id="what-are-cookies">2. What Are Cookies</h2>
        <p>
          Cookies are small text files that websites send to your computer or mobile device
          when you visit them. They help websites remember your preferences and improve your
          browsing experience. Cookies can be &ldquo;persistent&rdquo; or &ldquo;session&rdquo; cookies.
        </p>

        <h2 id="how-we-use-cookies">3. How We Use Cookies</h2>
        <p>We use cookies for the following purposes:</p>
        <ul>
          <li><strong>Essential Cookies:</strong> Required for website functionality</li>
          <li><strong>Analytics Cookies:</strong> Help us understand website usage</li>
          <li><strong>Functional Cookies:</strong> Remember your preferences</li>
          <li><strong>Marketing Cookies:</strong> Deliver relevant advertisements</li>
        </ul>

        <h2 id="types-of-cookies">4. Types of Cookies We Use</h2>
        <h3>4.1 Essential Cookies</h3>
        <p>
          These cookies are necessary for the website to function and cannot be switched off
          in our systems. They are usually only set in response to actions made by you which
          amount to a request for services.
        </p>

        <h3>4.2 Analytics Cookies</h3>
        <p>
          These cookies allow us to count visits and traffic sources so we can measure and
          improve the performance of our site. They help us to know which pages are the most
          and least popular.
        </p>

        <h3>4.3 Functional Cookies</h3>
        <p>
          These cookies enable the website to provide enhanced functionality and personalisation.
          They may be set by us or by third-party providers whose services we have added to our pages.
        </p>

        <h3>4.4 Marketing Cookies</h3>
        <p>
          These cookies may be set through our site by our advertising partners. They may be
          used by those companies to build a profile of your interests and show you relevant
          adverts on other sites.
        </p>

        <h2 id="third-party-cookies">5. Third-Party Cookies</h2>
        <p>
          In some special cases we also use cookies provided by trusted third parties. The
          following section details which third-party cookies you might encounter through this site:
        </p>
        <ul>
          <li>Google Analytics - for website analytics</li>
          <li>Social media platforms - for social sharing functionality</li>
          <li>Payment processors - for secure payment processing</li>
        </ul>

        <h2 id="managing-cookies">6. Managing Your Cookie Preferences</h2>
        <p>You can control cookies in several ways:</p>
        <ul>
          <li>Use our cookie consent banner to manage preferences</li>
          <li>Adjust browser settings to block or delete cookies</li>
          <li>Use browser extensions to manage cookie preferences</li>
          <li>Contact us to exercise your data protection rights</li>
        </ul>

        <h2 id="cookie-consent">7. Cookie Consent</h2>
        <p>
          When you first visit our website, you will be asked to consent to our use of cookies.
          You can withdraw your consent at any time by updating your cookie preferences or
          contacting our privacy team.
        </p>

        <h2 id="data-sharing">8. Data Sharing and Cookies</h2>
        <p>
          Some cookies may involve the transmission of information to third parties for the
          purposes described above. We ensure that all third parties we work with maintain
          appropriate privacy and security standards.
        </p>

        <h2 id="retention">9. Cookie Retention</h2>
        <p>
          Cookies have different lifespans depending on their purpose:
        </p>
        <ul>
          <li>Session cookies expire when you close your browser</li>
          <li>Persistent cookies remain until deleted or expired</li>
          <li>Essential cookies may have longer retention periods</li>
        </ul>

        <h2 id="updates">10. Updates to This Policy</h2>
        <p>
          We may update this Cookie Policy from time to time to reflect changes in our practices
          or for other operational, legal, or regulatory reasons.
        </p>

        <h2 id="contact">11. Contact Us</h2>
        <p>
          If you have any questions about our use of cookies, please contact us at privacy@bangkeutaipro.com.
        </p>
      </div>
    ),
    "essential-cookies": (
      <div>
        <h2 id="what-are-essential">1. What Are Essential Cookies</h2>
        <p>
          Essential cookies are strictly necessary for our website to function properly.
          These cookies enable core functionality such as security, network management,
          and accessibility. Without these cookies, the website cannot function properly.
        </p>

        <h2 id="why-essential">2. Why Are Essential Cookies Necessary</h2>
        <p>
          Essential cookies are required because they enable you to move around the website
          and use its features, such as accessing secure areas. Without these cookies, services
          you have asked for, like shopping baskets or e-billing, cannot be provided.
        </p>

        <h2 id="examples-essential">3. Examples of Essential Cookies</h2>
        <ul>
          <li><strong>Authentication Cookies:</strong> Keep you logged in during your session</li>
          <li><strong>Security Cookies:</strong> Protect against security threats</li>
          <li><strong>Session Cookies:</strong> Remember your actions during a browsing session</li>
          <li><strong>Load Balancing Cookies:</strong> Distribute traffic across servers</li>
        </ul>

        <h2 id="legal-basis">4. Legal Basis</h2>
        <p>
          Essential cookies are necessary for the legitimate interests of providing the
          service you have requested. They are also necessary for compliance with legal
          obligations in some cases.
        </p>

        <h2 id="control-essential">5. Can You Control Essential Cookies</h2>
        <p>
          Essential cookies cannot be disabled through our cookie preference center because
          they are necessary for the website to function. However, you can control them through
          your browser settings, though this may affect website functionality.
        </p>

        <h2 id="retention-essential">6. Retention Period</h2>
        <p>
          Essential cookies typically have short retention periods:
        </p>
        <ul>
          <li>Session cookies expire when you close your browser</li>
          <li>Authentication cookies may last for your session duration</li>
          <li>Some security cookies may persist longer for protection purposes</li>
        </ul>
      </div>
    ),
    "analytics-cookies": (
      <div>
        <h2 id="what-analytics">1. What Are Analytics Cookies</h2>
        <p>
          Analytics cookies collect information about how visitors use our website, such as
          which pages are visited most often, how users navigate the site, and if they receive
          error messages. This information helps us improve our website performance.
        </p>

        <h2 id="how-analytics-work">2. How Analytics Cookies Work</h2>
        <p>
          Analytics cookies track anonymous information about:
        </p>
        <ul>
          <li>Pages visited and time spent on each page</li>
          <li>User journey through the website</li>
          <li>Device and browser information</li>
          <li>Geographic location (general region only)</li>
          <li>Referral sources (how users found our site)</li>
        </ul>

        <h2 id="data-collection">3. What Data Do We Collect</h2>
        <p>
          Analytics cookies collect aggregated, anonymized data that cannot be used to
          identify individual users. The data collected includes:
        </p>
        <ul>
          <li>IP addresses (anonymized)</li>
          <li>Browser type and version</li>
          <li>Operating system</li>
          <li>Screen resolution</li>
          <li>Time and date of visits</li>
        </ul>

        <h2 id="third-party-analytics">4. Third-Party Analytics Services</h2>
        <p>
          We use third-party analytics services such as Google Analytics. These services
          have their own privacy policies and may collect additional information according
          to their terms.
        </p>

        <h2 id="opt-out-analytics">5. Opting Out of Analytics Cookies</h2>
        <p>
          You can opt out of analytics cookies through:
        </p>
        <ul>
          <li>Our cookie preference center</li>
          <li>Browser settings to block analytics cookies</li>
          <li>Third-party opt-out tools (like Google Analytics opt-out)</li>
        </ul>

        <h2 id="impact-opt-out">6. Impact of Opting Out</h2>
        <p>
          Opting out of analytics cookies will not affect your ability to use our website,
          but it will prevent us from understanding how to improve our services based on
          user behavior patterns.
        </p>
      </div>
    )
    // Add more document content as needed...
  }

  return content[documentId as keyof typeof content] || (
    <div>
      <h2>Document Content</h2>
      <p>
        This comprehensive cookie document covers all aspects of {documentId.replace('-', ' ')}.
        Please review all sections carefully to understand your cookie rights and preferences.
      </p>

      <h3>Important Notice</h3>
      <p>
        This document is legally binding and governs our cookie practices.
        By continuing to use our services, you acknowledge that you have read and understood these policies.
      </p>

      <h3>Contact Information</h3>
      <p>
        For questions or clarifications regarding this document, please contact our privacy team
        at privacy@bangkeutaipro.com.
      </p>
    </div>
  )
}

// Cookie documents data
const cookieDocuments = [
  {
    id: "cookie-policy",
    slug: "cookie-policy",
    title: "Cookie Policy",
    description: "Complete overview of our cookie usage and your consent rights",
    category: "Core Policy",
    version: "1.9",
    lastUpdated: "2025-10-15",
    icon: Cookie,
    compliance: ["GDPR", "CCPA"],
    tableOfContents: [
      { id: "introduction", title: "1. Introduction" },
      { id: "what-are-cookies", title: "2. What Are Cookies" },
      { id: "how-we-use-cookies", title: "3. How We Use Cookies" },
      { id: "types-of-cookies", title: "4. Types of Cookies We Use" },
      { id: "third-party-cookies", title: "5. Third-Party Cookies" },
      { id: "managing-cookies", title: "6. Managing Your Cookie Preferences" },
      { id: "cookie-consent", title: "7. Cookie Consent" },
      { id: "data-sharing", title: "8. Data Sharing and Cookies" },
      { id: "retention", title: "9. Cookie Retention" },
      { id: "updates", title: "10. Updates to This Policy" },
      { id: "contact", title: "11. Contact Us" }
    ]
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
    compliance: ["GDPR", "ePrivacy"],
    tableOfContents: [
      { id: "consent-framework", title: "1. Consent Framework" },
      { id: "obtaining-consent", title: "2. Obtaining Consent" },
      { id: "consent-preferences", title: "3. Managing Preferences" },
      { id: "consent-withdrawal", title: "4. Consent Withdrawal" },
      { id: "consent-records", title: "5. Consent Records" },
      { id: "consent-validation", title: "6. Consent Validation" }
    ]
  },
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
    cookieType: "Essential",
    tableOfContents: [
      { id: "what-are-essential", title: "1. What Are Essential Cookies" },
      { id: "why-essential", title: "2. Why Are Essential Cookies Necessary" },
      { id: "examples-essential", title: "3. Examples of Essential Cookies" },
      { id: "legal-basis", title: "4. Legal Basis" },
      { id: "control-essential", title: "5. Can You Control Essential Cookies" },
      { id: "retention-essential", title: "6. Retention Period" }
    ]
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
    cookieType: "Analytics",
    tableOfContents: [
      { id: "what-analytics", title: "1. What Are Analytics Cookies" },
      { id: "how-analytics-work", title: "2. How Analytics Cookies Work" },
      { id: "data-collection", title: "3. What Data Do We Collect" },
      { id: "third-party-analytics", title: "4. Third-Party Analytics Services" },
      { id: "opt-out-analytics", title: "5. Opting Out of Analytics Cookies" },
      { id: "impact-opt-out", title: "6. Impact of Opting Out" }
    ]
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
    cookieType: "Marketing",
    tableOfContents: [
      { id: "marketing-purpose", title: "1. Purpose of Marketing Cookies" },
      { id: "how-marketing-work", title: "2. How Marketing Cookies Work" },
      { id: "targeted-advertising", title: "3. Targeted Advertising" },
      { id: "retargeting", title: "4. Retargeting and Remarketing" },
      { id: "third-party-marketing", title: "5. Third-Party Marketing Partners" },
      { id: "opt-out-marketing", title: "6. Opting Out of Marketing Cookies" }
    ]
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
    cookieType: "Functional",
    tableOfContents: [
      { id: "functional-purpose", title: "1. Purpose of Functional Cookies" },
      { id: "examples-functional", title: "2. Examples of Functional Cookies" },
      { id: "user-experience", title: "3. Enhancing User Experience" },
      { id: "personalization", title: "4. Personalization Features" },
      { id: "accessibility", title: "5. Accessibility Settings" },
      { id: "managing-functional", title: "6. Managing Functional Cookies" }
    ]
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
    cookieType: "Third-Party",
    tableOfContents: [
      { id: "third-party-definition", title: "1. What Are Third-Party Cookies" },
      { id: "third-party-partners", title: "2. Our Third-Party Partners" },
      { id: "data-sharing-third", title: "3. Data Sharing with Third Parties" },
      { id: "third-party-controls", title: "4. Controlling Third-Party Cookies" },
      { id: "third-party-privacy", title: "5. Third-Party Privacy Policies" },
      { id: "opt-out-third", title: "6. Opting Out of Third-Party Cookies" }
    ]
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
    cookieType: "Tracking",
    tableOfContents: [
      { id: "tracking-purpose", title: "1. Purpose of Tracking Cookies" },
      { id: "cross-site-tracking", title: "2. Cross-Site Tracking" },
      { id: "advertising-tracking", title: "3. Advertising and Tracking" },
      { id: "user-profiling", title: "4. User Profiling" },
      { id: "tracking-technologies", title: "5. Tracking Technologies" },
      { id: "privacy-tracking", title: "6. Privacy and Tracking" }
    ]
  },
  {
    id: "cookie-settings-guide",
    slug: "cookie-settings-guide",
    title: "Cookie Settings Guide",
    description: "Step-by-step guide to managing your cookie preferences",
    category: "User Guide",
    version: "1.5",
    lastUpdated: "2025-09-20",
    icon: Eye,
    compliance: ["GDPR"],
    tableOfContents: [
      { id: "accessing-settings", title: "1. Accessing Cookie Settings" },
      { id: "understanding-options", title: "2. Understanding Your Options" },
      { id: "changing-preferences", title: "3. Changing Your Preferences" },
      { id: "browser-settings", title: "4. Browser Cookie Settings" },
      { id: "mobile-settings", title: "5. Mobile Device Settings" },
      { id: "troubleshooting", title: "6. Troubleshooting" }
    ]
  },
  {
    id: "cookie-consent-framework",
    slug: "cookie-consent-framework",
    title: "Cookie Consent Framework",
    description: "Technical implementation of our cookie consent management system",
    category: "Technical",
    version: "2.3",
    lastUpdated: "2025-09-15",
    icon: Database,
    compliance: ["GDPR", "ePrivacy"],
    tableOfContents: [
      { id: "framework-overview", title: "1. Framework Overview" },
      { id: "technical-implementation", title: "2. Technical Implementation" },
      { id: "consent-storage", title: "3. Consent Storage" },
      { id: "consent-validation", title: "4. Consent Validation" },
      { id: "framework-updates", title: "5. Framework Updates" },
      { id: "compliance-monitoring", title: "6. Compliance Monitoring" }
    ]
  },
  {
    id: "opt-out-procedures",
    slug: "opt-out-procedures",
    title: "Cookie Opt-Out Procedures",
    description: "How to opt-out of non-essential cookies and tracking",
    category: "User Rights",
    version: "1.9",
    lastUpdated: "2025-09-10",
    icon: EyeOff,
    compliance: ["GDPR", "CCPA"],
    tableOfContents: [
      { id: "opt-out-methods", title: "1. Opt-Out Methods" },
      { id: "category-opt-out", title: "2. Category-Based Opt-Out" },
      { id: "global-opt-out", title: "3. Global Privacy Controls" },
      { id: "third-party-opt-out", title: "4. Third-Party Opt-Out Tools" },
      { id: "opt-out-verification", title: "5. Opt-Out Verification" },
      { id: "opt-out-limitations", title: "6. Opt-Out Limitations" }
    ]
  },
  {
    id: "consent-withdrawal",
    slug: "consent-withdrawal",
    title: "Consent Withdrawal Guide",
    description: "How to withdraw your cookie consent and manage preferences",
    category: "User Rights",
    version: "1.3",
    lastUpdated: "2025-09-05",
    icon: AlertTriangle,
    compliance: ["GDPR"],
    tableOfContents: [
      { id: "withdrawal-rights", title: "1. Your Right to Withdraw Consent" },
      { id: "withdrawal-methods", title: "2. Methods to Withdraw Consent" },
      { id: "withdrawal-effect", title: "3. Effect of Consent Withdrawal" },
      { id: "withdrawal-records", title: "4. Withdrawal Records" },
      { id: "re-consent", title: "5. Re-Consent Process" },
      { id: "withdrawal-support", title: "6. Support for Consent Withdrawal" }
    ]
  }
]