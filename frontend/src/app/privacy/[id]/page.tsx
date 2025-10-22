// app/privacy/[id]/page.tsx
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
  Shield,
  Lock,
  Eye,
  Database,
  Globe,
  Users,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

interface PrivacyDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function PrivacyDetailPage({ params }: PrivacyDetailPageProps) {
  const { id } = await params
  const privacyDoc = privacyDocuments.find(doc => doc.slug === id)

  if (!privacyDoc) {
    notFound()
  }

  const formattedDate = new Date(privacyDoc.lastUpdated).toLocaleDateString('en-US', {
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
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <span>/</span>
            <span className="text-foreground font-medium">{privacyDoc.title}</span>
          </nav>
        </div>
      </div>

      {/* Header Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/privacy">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Privacy
              </Button>
            </Link>

            {/* Document Header */}
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              {/* Document Icon */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <privacyDoc.icon className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Document Details */}
              <div className="flex-1">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">{privacyDoc.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">{privacyDoc.description}</p>

                {/* Document Meta */}
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{privacyDoc.category}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <span>Last updated: {formattedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <span>Version {privacyDoc.version}</span>
                  </div>
                </div>

                {/* Compliance Badges */}
                {privacyDoc.compliance && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {privacyDoc.compliance.map((cert) => (
                      <Badge key={cert} variant="secondary" className="text-sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {cert} Compliant
                      </Badge>
                    ))}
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
                      {privacyDoc.tableOfContents.map((item, index) => (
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
                      <span>{privacyDoc.version}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Category:</span>
                      <span>{privacyDoc.category}</span>
                    </div>
                    {privacyDoc.compliance && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Compliance:</span>
                        <span>{privacyDoc.compliance.join(', ')}</span>
                      </div>
                    )}
                    <Button variant="outline" size="sm" className="w-full mt-4">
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
                      {getDocumentContent(privacyDoc.id)}
                    </div>

                    {/* Document Footer */}
                    <div className="mt-12 pt-8 border-t">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">
                            This document was last updated on {formattedDate}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Version {privacyDoc.version} | {privacyDoc.category}
                            {privacyDoc.compliance && ` | ${privacyDoc.compliance.join(', ')} Compliant`}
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
                  <h3 className="text-2xl font-bold mb-6">Related Privacy Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {privacyDocuments
                      .filter(doc => doc.id !== privacyDoc.id && doc.category === privacyDoc.category)
                      .slice(0, 4)
                      .map((relatedDoc) => (
                        <Card key={relatedDoc.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <relatedDoc.icon className="h-8 w-8 text-primary mt-1" />
                              <div className="flex-1">
                                <Link
                                  href={`/privacy/${relatedDoc.slug}`}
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

// Document content functions
function getDocumentContent(documentId: string) {
  const content = {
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
    "gdpr-compliance": (
      <div>
        <h2 id="gdpr-overview">1. GDPR Overview</h2>
        <p>
          The General Data Protection Regulation (GDPR) is a comprehensive data protection law that
          came into effect in the European Union on May 25, 2018. It establishes strict requirements
          for how organizations collect, process, and protect personal data of EU residents.
        </p>

        <h2 id="our-gdpr-commitment">2. Our GDPR Commitment</h2>
        <p>
          BangkeutAIPro is fully committed to GDPR compliance. We have implemented comprehensive
          measures to ensure that all personal data processing activities comply with GDPR requirements.
        </p>

        <h2 id="lawful-basis">3. Lawful Basis for Processing</h2>
        <p>We process personal data based on the following lawful bases:</p>
        <ul>
          <li><strong>Consent:</strong> When you explicitly agree to data processing</li>
          <li><strong>Contract:</strong> Processing necessary for service provision</li>
          <li><strong>Legitimate Interest:</strong> For business operations and improvements</li>
          <li><strong>Legal Obligation:</strong> When required by law</li>
        </ul>

        <h2 id="data-subject-rights">4. Data Subject Rights</h2>
        <p>Under GDPR, you have the following rights:</p>
        <ul>
          <li><strong>Right to Access:</strong> Request copies of your personal data</li>
          <li><strong>Right to Rectification:</strong> Correct inaccurate data</li>
          <li><strong>Right to Erasure:</strong> Request deletion of your data</li>
          <li><strong>Right to Restrict Processing:</strong> Limit how we use your data</li>
          <li><strong>Right to Data Portability:</strong> Receive your data in a structured format</li>
          <li><strong>Right to Object:</strong> Object to data processing</li>
        </ul>

        <h2 id="data-protection-officer">5. Data Protection Officer</h2>
        <p>
          We have appointed a Data Protection Officer (DPO) who oversees our GDPR compliance efforts.
          You can contact our DPO at dpo@bangkeutaipro.com for any privacy-related concerns.
        </p>

        <h2 id="data-protection-impact-assessment">6. Data Protection Impact Assessment</h2>
        <p>
          We conduct Data Protection Impact Assessments (DPIAs) for high-risk processing activities
          to identify and mitigate privacy risks before implementing new systems or processes.
        </p>

        <h2 id="international-data-transfers">7. International Data Transfers</h2>
        <p>
          When transferring data outside the EU/EEA, we ensure adequate protection through:
        </p>
        <ul>
          <li>Adequacy decisions by the European Commission</li>
          <li>Standard Contractual Clauses</li>
          <li>Binding Corporate Rules</li>
          <li>Certification schemes</li>
        </ul>

        <h2 id="breach-notification">8. Breach Notification</h2>
        <p>
          In case of a personal data breach, we will notify the relevant supervisory authority
          within 72 hours and affected individuals without undue delay when there is a high risk
          to their rights and freedoms.
        </p>

        <h2 id="gdpr-certifications">9. GDPR Certifications and Audits</h2>
        <p>
          We maintain GDPR compliance through regular audits and certifications. Our data processing
          systems are regularly reviewed by independent auditors to ensure ongoing compliance.
        </p>

        <h2 id="contact-gdpr">10. Contact for GDPR Matters</h2>
        <p>
          For GDPR-related inquiries, please contact our Data Protection Officer at dpo@bangkeutaipro.com
          or use our data subject rights request form.
        </p>
      </div>
    ),
    "security-policy": (
      <div>
        <h2 id="security-commitment">1. Security Commitment</h2>
        <p>
          BangkeutAIPro is committed to maintaining the highest standards of information security.
          This Security Policy outlines our comprehensive approach to protecting your data and systems.
        </p>

        <h2 id="security-framework">2. Security Framework</h2>
        <p>
          Our security program is based on industry standards including ISO 27001, NIST, and SOC 2.
          We maintain a comprehensive Information Security Management System (ISMS).
        </p>

        <h2 id="access-controls">3. Access Controls</h2>
        <h3>3.1 Authentication</h3>
        <p>We implement multi-factor authentication (MFA) for all user accounts and administrative access.</p>

        <h3>3.2 Authorization</h3>
        <p>Access to systems and data is granted based on the principle of least privilege.</p>

        <h3>3.3 Access Monitoring</h3>
        <p>All access attempts are logged and monitored for suspicious activity.</p>

        <h2 id="data-encryption">4. Data Encryption</h2>
        <h3>4.1 Data at Rest</h3>
        <p>All stored data is encrypted using AES-256 encryption standards.</p>

        <h3>4.2 Data in Transit</h3>
        <p>All data transmission uses TLS 1.3 encryption with perfect forward secrecy.</p>

        <h2 id="network-security">5. Network Security</h2>
        <p>
          Our network infrastructure includes multiple layers of protection:
        </p>
        <ul>
          <li>Next-generation firewalls</li>
          <li>Intrusion detection and prevention systems</li>
          <li>DDoS protection</li>
          <li>Network segmentation</li>
        </ul>

        <h2 id="incident-response">6. Incident Response</h2>
        <p>
          We maintain a comprehensive incident response plan that includes:
        </p>
        <ul>
          <li>24/7 security monitoring</li>
          <li>Rapid incident detection and assessment</li>
          <li>Coordinated response procedures</li>
          <li>Regular incident response drills</li>
        </ul>

        <h2 id="vulnerability-management">7. Vulnerability Management</h2>
        <p>
          We conduct regular security assessments and vulnerability scans:
        </p>
        <ul>
          <li>Automated vulnerability scanning</li>
          <li>Regular penetration testing</li>
          <li>Third-party security audits</li>
          <li>Patch management procedures</li>
        </ul>

        <h2 id="physical-security">8. Physical Security</h2>
        <p>
          Our data centers and facilities are protected by:
        </p>
        <ul>
          <li>24/7 physical security monitoring</li>
          <li>Biometric access controls</li>
          <li>Environmental controls</li>
          <li>Redundant power and cooling systems</li>
        </ul>

        <h2 id="employee-training">9. Employee Training and Awareness</h2>
        <p>
          All employees receive regular security training covering:
        </p>
        <ul>
          <li>Information security policies</li>
          <li>Phishing awareness</li>
          <li>Social engineering prevention</li>
          <li>Data handling procedures</li>
        </ul>

        <h2 id="third-party-risk">10. Third-Party Risk Management</h2>
        <p>
          We assess and monitor all third-party vendors and partners to ensure they meet our security standards.
        </p>

        <h2 id="continuous-improvement">11. Continuous Improvement</h2>
        <p>
          Our security program is continuously improved through regular reviews, audits, and updates
          to address emerging threats and regulatory requirements.
        </p>

        <h2 id="reporting-security-issues">12. Reporting Security Issues</h2>
        <p>
          If you discover a security vulnerability, please report it immediately to security@bangkeutaipro.com.
          We have a bug bounty program for responsible disclosure.
        </p>
      </div>
    )
    // Add more document content as needed...
  }

  return content[documentId as keyof typeof content] || (
    <div>
      <h2>Document Content</h2>
      <p>
        This comprehensive privacy document covers all aspects of {documentId.replace('-', ' ')}.
        Please review all sections carefully to understand your rights and our commitments.
      </p>

      <h3>Important Notice</h3>
      <p>
        This document is legally binding and governs our privacy practices.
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

// Privacy documents data
const privacyDocuments = [
  {
    id: "privacy-policy",
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "Complete overview of how we collect, use, and protect your personal information",
    category: "Core Privacy",
    version: "2.4",
    lastUpdated: "2025-10-15",
    icon: Shield,
    compliance: ["GDPR", "CCPA"],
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
    id: "data-processing-agreement",
    slug: "data-processing-agreement",
    title: "Data Processing Agreement",
    description: "Legal agreement for processing personal data on behalf of our customers",
    category: "Legal",
    version: "1.8",
    lastUpdated: "2025-10-10",
    icon: FileText,
    compliance: ["GDPR"],
    tableOfContents: [
      { id: "parties", title: "1. Parties" },
      { id: "definitions", title: "2. Definitions" },
      { id: "processing-purpose", title: "3. Purpose of Processing" },
      { id: "data-subject-rights", title: "4. Data Subject Rights" },
      { id: "security-measures", title: "5. Security Measures" },
      { id: "subprocessing", title: "6. Subprocessing" },
      { id: "data-breach", title: "7. Data Breach Notification" },
      { id: "audits", title: "8. Audits and Inspections" },
      { id: "termination", title: "9. Termination" },
      { id: "liability", title: "10. Liability" }
    ]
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
    compliance: ["GDPR", "CCPA"],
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
  {
    id: "gdpr-compliance",
    slug: "gdpr-compliance",
    title: "GDPR Compliance Guide",
    description: "Our compliance with the EU General Data Protection Regulation",
    category: "Compliance",
    version: "3.1",
    lastUpdated: "2025-10-12",
    icon: Globe,
    compliance: ["GDPR"],
    tableOfContents: [
      { id: "gdpr-overview", title: "1. GDPR Overview" },
      { id: "our-gdpr-commitment", title: "2. Our GDPR Commitment" },
      { id: "lawful-basis", title: "3. Lawful Basis for Processing" },
      { id: "data-subject-rights", title: "4. Data Subject Rights" },
      { id: "data-protection-officer", title: "5. Data Protection Officer" },
      { id: "data-protection-impact-assessment", title: "6. Data Protection Impact Assessment" },
      { id: "international-data-transfers", title: "7. International Data Transfers" },
      { id: "breach-notification", title: "8. Breach Notification" },
      { id: "gdpr-certifications", title: "9. GDPR Certifications and Audits" },
      { id: "contact-gdpr", title: "10. Contact for GDPR Matters" }
    ]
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
    compliance: ["CCPA"],
    tableOfContents: [
      { id: "ccpa-overview", title: "1. CCPA Overview" },
      { id: "personal-information", title: "2. Personal Information We Collect" },
      { id: "information-sharing", title: "3. How We Share Information" },
      { id: "your-rights-ccpa", title: "4. Your Rights Under CCPA" },
      { id: "exercising-rights", title: "5. How to Exercise Your Rights" },
      { id: "non-discrimination", title: "6. Non-Discrimination" },
      { id: "contact-ccpa", title: "7. Contact for CCPA Matters" }
    ]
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
    compliance: ["GDPR", "CCPA"],
    tableOfContents: [
      { id: "right-to-access", title: "1. Right to Access" },
      { id: "right-to-rectification", title: "2. Right to Rectification" },
      { id: "right-to-erasure", title: "3. Right to Erasure" },
      { id: "right-to-restriction", title: "4. Right to Restriction of Processing" },
      { id: "right-to-portability", title: "5. Right to Data Portability" },
      { id: "right-to-object", title: "6. Right to Object" },
      { id: "how-to-exercise", title: "7. How to Exercise Your Rights" },
      { id: "response-times", title: "8. Response Times" }
    ]
  },
  {
    id: "security-policy",
    slug: "security-policy",
    title: "Information Security Policy",
    description: "Our comprehensive approach to data security and protection",
    category: "Security",
    version: "2.7",
    lastUpdated: "2025-10-14",
    icon: Lock,
    compliance: ["ISO 27001", "SOC 2"],
    tableOfContents: [
      { id: "security-commitment", title: "1. Security Commitment" },
      { id: "security-framework", title: "2. Security Framework" },
      { id: "access-controls", title: "3. Access Controls" },
      { id: "data-encryption", title: "4. Data Encryption" },
      { id: "network-security", title: "5. Network Security" },
      { id: "incident-response", title: "6. Incident Response" },
      { id: "vulnerability-management", title: "7. Vulnerability Management" },
      { id: "physical-security", title: "8. Physical Security" },
      { id: "employee-training", title: "9. Employee Training and Awareness" },
      { id: "third-party-risk", title: "10. Third-Party Risk Management" },
      { id: "continuous-improvement", title: "11. Continuous Improvement" },
      { id: "reporting-security-issues", title: "12. Reporting Security Issues" }
    ]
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
    compliance: ["GDPR"],
    tableOfContents: [
      { id: "retention-principles", title: "1. Retention Principles" },
      { id: "data-categories", title: "2. Data Categories and Retention Periods" },
      { id: "legal-requirements", title: "3. Legal and Regulatory Requirements" },
      { id: "deletion-procedures", title: "4. Data Deletion Procedures" },
      { id: "archival-procedures", title: "5. Data Archival Procedures" },
      { id: "exceptions", title: "6. Exceptions to Retention Periods" }
    ]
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
    compliance: ["GDPR", "ISO 27001"],
    tableOfContents: [
      { id: "incident-definition", title: "1. Incident Definition" },
      { id: "response-team", title: "2. Incident Response Team" },
      { id: "incident-classification", title: "3. Incident Classification" },
      { id: "response-procedures", title: "4. Response Procedures" },
      { id: "communication-plan", title: "5. Communication Plan" },
      { id: "recovery-procedures", title: "6. Recovery Procedures" },
      { id: "post-incident-review", title: "7. Post-Incident Review" }
    ]
  }
]