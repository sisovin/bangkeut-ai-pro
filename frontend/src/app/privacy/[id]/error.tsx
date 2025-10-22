// app/privacy/[id]/error.tsx
'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  AlertTriangle,
  ArrowLeft,
  Home,
  RefreshCw,
  Shield,
  Search,
  Eye,
  FileText
} from "lucide-react"

interface PrivacyErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function PrivacyError({ error, reset }: PrivacyErrorProps) {
  const isNotFound = error.message.includes('not found') || error.message.includes('404')

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
            <span>/</span>
            <span className="text-destructive">Error</span>
          </nav>
        </div>
      </div>

      {/* Error Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Error Icon */}
            <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <AlertTriangle className="h-10 w-10 text-destructive" />
            </div>

            {/* Error Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {isNotFound ? 'Privacy Document Not Found' : 'Privacy Document Error'}
            </h1>

            {/* Error Description */}
            <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
              {isNotFound
                ? "The privacy document you're looking for doesn't exist or may have been moved."
                : "We encountered an error while loading this privacy document. Please try again or contact our privacy team if the problem persists."
              }
            </p>

            {/* Error Details (only in development) */}
            {process.env.NODE_ENV === 'development' && (
              <Alert className="mb-8 text-left">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Error Details:</strong>
                  <br />
                  <code className="text-sm break-all">
                    {error.message}
                  </code>
                  {error.digest && (
                    <>
                      <br />
                      <strong>Digest:</strong> {error.digest}
                    </>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button onClick={reset} size="lg" className="min-w-[140px]">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>

              <Link href="/privacy">
                <Button variant="outline" size="lg" className="min-w-[140px]">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Privacy
                </Button>
              </Link>

              <Link href="/">
                <Button variant="outline" size="lg" className="min-w-[140px]">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Button>
              </Link>
            </div>

            {/* Help Section */}
            <Card className="text-left">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Need Privacy Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  If you&apos;re having trouble accessing our privacy documents or have questions about your data,
                  here are some options:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Browse All Privacy Documents</h4>
                    <p className="text-sm text-muted-foreground">
                      Visit our privacy overview page to see all available privacy documents.
                    </p>
                    <Link href="/privacy">
                      <Button variant="outline" size="sm">
                        <Search className="h-4 w-4 mr-2" />
                        Browse Privacy Docs
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Exercise Your Rights</h4>
                    <p className="text-sm text-muted-foreground">
                      Learn about and exercise your data protection rights.
                    </p>
                    <Link href="/privacy/data-subject-rights">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Data Subject Rights
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    <strong>Popular Privacy Documents:</strong>
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Link href="/privacy/privacy-policy">
                      <Button variant="ghost" size="sm">
                        Privacy Policy
                      </Button>
                    </Link>
                    <Link href="/privacy/gdpr-compliance">
                      <Button variant="ghost" size="sm">
                        GDPR Compliance
                      </Button>
                    </Link>
                    <Link href="/privacy/cookie-policy">
                      <Button variant="ghost" size="sm">
                        Cookie Policy
                      </Button>
                    </Link>
                    <Link href="/privacy/security-policy">
                      <Button variant="ghost" size="sm">
                        Security Policy
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-2">Contact Our Privacy Team</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    For urgent privacy concerns or questions about your data:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/contact">
                        <FileText className="h-4 w-4 mr-2" />
                        Contact Form
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm">
                      <a href="mailto:privacy@bangkeutaipro.com" className="flex items-center">
                        <Shield className="h-4 w-4 mr-2" />
                        privacy@bangkeutaipro.com
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}