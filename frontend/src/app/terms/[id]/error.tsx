// app/terms/[id]/error.tsx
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
  FileText,
  Search
} from "lucide-react"

interface TermsErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function TermsError({ error, reset }: TermsErrorProps) {
  const isNotFound = error.message.includes('not found') || error.message.includes('404')

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/terms" className="hover:text-foreground">Terms</Link>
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
              {isNotFound ? 'Document Not Found' : 'Something Went Wrong'}
            </h1>

            {/* Error Description */}
            <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
              {isNotFound
                ? "The legal document you're looking for doesn't exist or may have been moved."
                : "We encountered an error while loading this legal document. Please try again or contact support if the problem persists."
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

              <Link href="/terms">
                <Button variant="outline" size="lg" className="min-w-[140px]">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Terms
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
                  <FileText className="h-5 w-5" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  If you&apos;re having trouble accessing our legal documents, here are some options:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold">Browse All Documents</h4>
                    <p className="text-sm text-muted-foreground">
                      Visit our terms overview page to see all available legal documents.
                    </p>
                    <Link href="/terms">
                      <Button variant="outline" size="sm">
                        <Search className="h-4 w-4 mr-2" />
                        Browse Terms
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Contact Support</h4>
                    <p className="text-sm text-muted-foreground">
                      Get help from our support team for any questions about our terms.
                    </p>
                    <Link href="/support">
                      <Button variant="outline" size="sm">
                        Contact Support
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    <strong>Popular Documents:</strong>
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Link href="/terms/terms-of-service">
                      <Button variant="ghost" size="sm">
                        Terms of Service
                      </Button>
                    </Link>
                    <Link href="/terms/privacy-policy">
                      <Button variant="ghost" size="sm">
                        Privacy Policy
                      </Button>
                    </Link>
                    <Link href="/terms/cookie-policy">
                      <Button variant="ghost" size="sm">
                        Cookie Policy
                      </Button>
                    </Link>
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