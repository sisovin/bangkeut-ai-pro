// app/terms/[id]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Calendar,
  Download,
  Share2,
  Bookmark,
  FileText,
  ExternalLink,
  Printer,
  Shield,
  Cookie
} from "lucide-react"

interface TermsDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function TermsDetailPage({ params }: TermsDetailPageProps) {
  const { id } = await params
  const term = terms.find(t => t.slug === id)

  if (!term) {
    notFound()
  }

  const formattedDate = new Date(term.lastUpdated).toLocaleDateString('en-US', {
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
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{term.title}</span>
          </nav>
        </div>
      </div>

      {/* Header Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/terms">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Terms
              </Button>
            </Link>

            {/* Document Header */}
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              {/* Document Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                  <term.icon className="h-8 w-8 text-primary" />
                </div>
              </div>

              {/* Document Details */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{term.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">{term.description}</p>

                {/* Document Meta */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{term.category}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>Last updated: {formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <span>Version {term.version}</span>
                  </div>
                </div>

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
                      {term.tableOfContents.map((item, index) => (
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
                      <span>{term.version}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Category:</span>
                      <span>{term.category}</span>
                    </div>
                    <Separator />
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View History
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <Card>
                  <CardContent className="p-8">
                    <div className="prose prose-lg max-w-none">
                      {getDocumentContent(term.id)}
                    </div>

                    {/* Document Footer */}
                    <div className="mt-12 pt-8 border-t">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            This document was last updated on {formattedDate}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Version {term.version} | {term.category}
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
                  <h3 className="text-2xl font-bold mb-6">Related Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {terms
                      .filter(t => t.id !== term.id && t.category === term.category)
                      .slice(0, 4)
                      .map((relatedTerm) => (
                        <Card key={relatedTerm.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <relatedTerm.icon className="h-8 w-8 text-primary mt-1" />
                              <div className="flex-1">
                                <Link
                                  href={`/terms/${relatedTerm.slug}`}
                                  className="font-semibold hover:text-primary transition-colors"
                                >
                                  {relatedTerm.title}
                                </Link>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {relatedTerm.description}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="outline" className="text-xs">
                                    v{relatedTerm.version}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">
                                    Updated {relatedTerm.lastUpdated}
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

// Document content functions
function getDocumentContent(documentId: string) {
  const content = {
    "terms-of-service": (
      <div>
        <h2 id="introduction">1. Introduction</h2>
        <p>
          Welcome to BangkeutAIPro. These Terms of Service (&quot;Terms&quot;) govern your use of our website,
          mobile applications, and AI-powered services (collectively, the &quot;Services&quot;). By accessing
          or using our Services, you agree to be bound by these Terms.
        </p>

        <h2 id="acceptance">2. Acceptance of Terms</h2>
        <p>
          By creating an account, accessing, or using our Services, you acknowledge that you have
          read, understood, and agree to be bound by these Terms and our Privacy Policy. If you
          do not agree to these Terms, please do not use our Services.
        </p>

        <h2 id="services-description">3. Services Description</h2>
        <p>
          BangkeutAIPro provides AI-powered services including but not limited to:
        </p>
        <ul>
          <li>ChatGPT Plus access with enhanced features</li>
          <li>Voice AI synthesis and processing</li>
          <li>Video AI generation and editing</li>
          <li>API access for developers</li>
          <li>Custom AI model training</li>
        </ul>

        <h2 id="user-accounts">4. User Accounts</h2>
        <h3>4.1 Account Creation</h3>
        <p>
          To use certain features of our Services, you must create an account. You agree to provide
          accurate, current, and complete information during the registration process and to update
          such information to keep it accurate, current, and complete.
        </p>

        <h3>4.2 Account Security</h3>
        <p>
          You are responsible for safeguarding your account credentials and for all activities that
          occur under your account. You must immediately notify us of any unauthorized use of your account.
        </p>

        <h2 id="acceptable-use">5. Acceptable Use Policy</h2>
        <p>
          You agree not to use our Services to:
        </p>
        <ul>
          <li>Violate any applicable laws or regulations</li>
          <li>Infringe on intellectual property rights</li>
          <li>Generate harmful, offensive, or inappropriate content</li>
          <li>Attempt to reverse engineer or compromise our systems</li>
          <li>Distribute malware or engage in fraudulent activities</li>
        </ul>

        <h2 id="content-ownership">6. Content Ownership and Rights</h2>
        <h3>6.1 Your Content</h3>
        <p>
          You retain ownership of content you create using our Services. However, you grant us a
          license to use, store, and process your content as necessary to provide the Services.
        </p>

        <h3>6.2 Our Content</h3>
        <p>
          All content, features, and functionality of our Services are owned by BangkeutAIPro and
          are protected by copyright, trademark, and other intellectual property laws.
        </p>

        <h2 id="payment-terms">7. Payment Terms</h2>
        <h3>7.1 Fees</h3>
        <p>
          Some Services require payment of fees. All fees are non-refundable unless otherwise
          specified in writing by BangkeutAIPro.
        </p>

        <h3>7.2 Billing</h3>
        <p>
          You agree to pay all charges associated with your account. We may change our fees at
          any time with 30 days notice.
        </p>

        <h2 id="termination">8. Termination</h2>
        <p>
          We may terminate or suspend your account and access to our Services immediately,
          without prior notice, for any reason, including breach of these Terms.
        </p>

        <h2 id="disclaimer">9. Disclaimer of Warranties</h2>
        <p>
          Our Services are provided &quot;as is&quot; without warranties of any kind. We do not guarantee
          that our Services will be uninterrupted, error-free, or secure.
        </p>

        <h2 id="limitation-liability">10. Limitation of Liability</h2>
        <p>
          In no event shall BangkeutAIPro be liable for any indirect, incidental, special,
          consequential, or punitive damages arising out of your use of our Services.
        </p>

        <h2 id="governing-law">11. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of Vietnam,
          without regard to its conflict of law provisions.
        </p>

        <h2 id="changes">12. Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. We will notify users of material
          changes via email or through our Services.
        </p>

        <h2 id="contact">13. Contact Information</h2>
        <p>
          If you have any questions about these Terms, please contact us at legal@bangkeutaipro.com.
        </p>
      </div>
    ),
    "privacy-policy": (
      <div>
        <h2 id="introduction">1. Introduction</h2>
        <p>
          At BangkeutAIPro, we are committed to protecting your privacy and personal information.
          This Privacy Policy explains how we collect, use, disclose, and safeguard your information
          when you use our Services.
        </p>

        <h2 id="information-collect">2. Information We Collect</h2>
        <h3>2.1 Personal Information</h3>
        <p>We collect personal information that you provide to us, including:</p>
        <ul>
          <li>Name, email address, and contact information</li>
          <li>Account credentials and profile information</li>
          <li>Payment information and billing details</li>
          <li>Content you create or upload to our Services</li>
        </ul>

        <h3>2.2 Usage Information</h3>
        <p>We automatically collect certain information when you use our Services:</p>
        <ul>
          <li>Device information and browser type</li>
          <li>IP address and location data</li>
          <li>Usage patterns and feature interactions</li>
          <li>Performance and diagnostic data</li>
        </ul>

        <h2 id="how-we-use">3. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, maintain, and improve our Services</li>
          <li>Process transactions and manage your account</li>
          <li>Send you important updates and communications</li>
          <li>Provide customer support and respond to inquiries</li>
          <li>Analyze usage patterns and improve user experience</li>
          <li>Ensure security and prevent fraud</li>
        </ul>

        <h2 id="information-sharing">4. Information Sharing and Disclosure</h2>
        <p>We do not sell, trade, or rent your personal information to third parties. We may share your information:</p>
        <ul>
          <li>With service providers who assist in our operations</li>
          <li>When required by law or to protect our rights</li>
          <li>In connection with a business transfer or acquisition</li>
          <li>With your explicit consent</li>
        </ul>

        <h2 id="data-security">5. Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to protect your personal
          information against unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h2 id="data-retention">6. Data Retention</h2>
        <p>
          We retain your personal information for as long as necessary to provide our Services,
          comply with legal obligations, resolve disputes, and enforce our agreements.
        </p>

        <h2 id="your-rights">7. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access and update your personal information</li>
          <li>Request deletion of your data</li>
          <li>Object to or restrict certain processing</li>
          <li>Data portability</li>
          <li>Withdraw consent where applicable</li>
        </ul>

        <h2 id="cookies">8. Cookies and Tracking</h2>
        <p>
          We use cookies and similar technologies to enhance your experience, analyze usage,
          and provide personalized content. See our Cookie Policy for more details.
        </p>

        <h2 id="international-transfers">9. International Data Transfers</h2>
        <p>
          Your information may be transferred to and processed in countries other than your own.
          We ensure appropriate safeguards are in place for such transfers.
        </p>

        <h2 id="childrens-privacy">10. Children&apos;s Privacy</h2>
        <p>
          Our Services are not intended for children under 13. We do not knowingly collect
          personal information from children under 13.
        </p>

        <h2 id="changes-privacy">11. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of material
          changes via email or through our Services.
        </p>

        <h2 id="contact-privacy">12. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at privacy@bangkeutaipro.com.
        </p>
      </div>
    ),
    "cookie-policy": (
      <div>
        <h2 id="what-are-cookies">1. What Are Cookies</h2>
        <p>
          Cookies are small text files that are stored on your device when you visit our website.
          They help us provide you with a better browsing experience and allow certain features to work properly.
        </p>

        <h2 id="how-we-use-cookies">2. How We Use Cookies</h2>
        <p>We use cookies for the following purposes:</p>
        <ul>
          <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
          <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
          <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
        </ul>

        <h2 id="types-of-cookies">3. Types of Cookies We Use</h2>
        <h3>3.1 First-party Cookies</h3>
        <p>Set directly by our website to provide core functionality.</p>

        <h3>3.2 Third-party Cookies</h3>
        <p>Set by third-party services we use, such as analytics providers.</p>

        <h3>3.3 Session Cookies</h3>
        <p>Temporary cookies that expire when you close your browser.</p>

        <h3>3.4 Persistent Cookies</h3>
        <p>Cookies that remain on your device for a set period or until deleted.</p>

        <h2 id="managing-cookies">4. Managing Your Cookie Preferences</h2>
        <p>You can control cookies through your browser settings:</p>
        <ul>
          <li>Accept or reject cookies</li>
          <li>Delete existing cookies</li>
          <li>Receive notifications about new cookies</li>
        </ul>

        <h2 id="cookie-consent">5. Cookie Consent</h2>
        <p>
          When you first visit our website, you will be asked to consent to our use of cookies.
          You can withdraw your consent at any time by updating your cookie preferences.
        </p>

        <h2 id="third-party-cookies">6. Third-Party Cookies</h2>
        <p>
          Some cookies are set by third-party services that appear on our website. We have no
          control over these cookies, and they are subject to the respective third party&apos;s privacy policy.
        </p>

        <h2 id="updates">7. Updates to This Policy</h2>
        <p>
          We may update this Cookie Policy from time to time. Any changes will be posted on this page
          with an updated revision date.
        </p>

        <h2 id="contact-cookies">8. Contact Us</h2>
        <p>
          If you have questions about our use of cookies, please contact us at privacy@bangkeutaipro.com.
        </p>
      </div>
    )
    // Add more document content as needed...
  }

  return content[documentId as keyof typeof content] || (
    <div>
      <h2>Document Content</h2>
      <p>
        This comprehensive legal document covers all aspects of {documentId.replace('-', ' ')}.
        Please review all sections carefully to understand your rights and obligations.
      </p>

      <h3>Important Notice</h3>
      <p>
        This document is legally binding and governs your use of BangkeutAIPro services.
        By continuing to use our services, you acknowledge that you have read and understood these terms.
      </p>

      <h3>Contact Information</h3>
      <p>
        For questions or clarifications regarding this document, please contact our legal team
        at legal@bangkeutaipro.com.
      </p>
    </div>
  )
}

// Terms data
const terms = [
  {
    id: "terms-of-service",
    slug: "terms-of-service",
    title: "Terms of Service",
    description: "Core terms governing the use of our services and platform",
    category: "Service Terms",
    version: "2.1",
    lastUpdated: "2025-10-15",
    icon: FileText,
    tableOfContents: [
      { id: "introduction", title: "1. Introduction" },
      { id: "acceptance", title: "2. Acceptance of Terms" },
      { id: "services-description", title: "3. Services Description" },
      { id: "user-accounts", title: "4. User Accounts" },
      { id: "acceptable-use", title: "5. Acceptable Use Policy" },
      { id: "content-ownership", title: "6. Content Ownership and Rights" },
      { id: "payment-terms", title: "7. Payment Terms" },
      { id: "termination", title: "8. Termination" },
      { id: "disclaimer", title: "9. Disclaimer of Warranties" },
      { id: "limitation-liability", title: "10. Limitation of Liability" },
      { id: "governing-law", title: "11. Governing Law" },
      { id: "changes", title: "12. Changes to Terms" },
      { id: "contact", title: "13. Contact Information" }
    ]
  },
  {
    id: "privacy-policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "How we protect and handle your personal information",
    category: "Privacy",
    version: "2.4",
    lastUpdated: "2025-10-10",
    icon: Shield,
    tableOfContents: [
      { id: "introduction", title: "1. Introduction" },
      { id: "information-collect", title: "2. Information We Collect" },
      { id: "how-we-use", title: "3. How We Use Your Information" },
      { id: "information-sharing", title: "4. Information Sharing and Disclosure" },
      { id: "data-security", title: "5. Data Security" },
      { id: "data-retention", title: "6. Data Retention" },
      { id: "your-rights", title: "7. Your Rights" },
      { id: "cookies", title: "8. Cookies and Tracking" },
      { id: "international-transfers", title: "9. International Data Transfers" },
      { id: "childrens-privacy", title: "10. Children's Privacy" },
      { id: "changes-privacy", title: "11. Changes to This Policy" },
      { id: "contact-privacy", title: "12. Contact Us" }
    ]
  },
  {
    id: "cookie-policy",
    slug: "cookie-policy",
    title: "Cookie Policy",
    description: "Cookie usage and tracking preferences",
    category: "Cookies",
    version: "1.9",
    lastUpdated: "2025-10-05",
    icon: Cookie,
    tableOfContents: [
      { id: "what-are-cookies", title: "1. What Are Cookies" },
      { id: "how-we-use-cookies", title: "2. How We Use Cookies" },
      { id: "types-of-cookies", title: "3. Types of Cookies We Use" },
      { id: "managing-cookies", title: "4. Managing Your Cookie Preferences" },
      { id: "cookie-consent", title: "5. Cookie Consent" },
      { id: "third-party-cookies", title: "6. Third-Party Cookies" },
      { id: "updates", title: "7. Updates to This Policy" },
      { id: "contact-cookies", title: "8. Contact Us" }
    ]
  },
  // Add more terms as needed...
]