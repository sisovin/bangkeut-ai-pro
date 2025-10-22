// app/cookie/[id]/error.tsx
'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  AlertTriangle,
  ArrowLeft,
  RefreshCw,
  Home,
  FileX,
  Cookie,
  Settings,
  HelpCircle
} from "lucide-react"

interface CookieErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function CookieErrorPage({ error, reset }: CookieErrorPageProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Cookie page error:', error)
  }, [error])

  const isNotFound = error.message.includes('not found') || error.message.includes('404')

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/cookie" className="hover:text-foreground">Cookie</Link>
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
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-8">
              {isNotFound ? (
                <FileX className="h-10 w-10 text-red-600" />
              ) : (
                <AlertTriangle className="h-10 w-10 text-red-600" />
              )}
            </div>

            {/* Error Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {isNotFound ? 'Cookie Document Not Found' : 'Something Went Wrong'}
            </h1>

            {/* Error Description */}
            <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
              {isNotFound
                ? "The cookie document you're looking for doesn't exist or may have been moved."
                : "We encountered an error while loading the cookie document. Please try again or contact support if the problem persists."
              }
            </p>

            {/* Error Details Alert */}
            <Alert className="mb-8 text-left">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Error Details:</strong> {error.message}
                {error.digest && (
                  <span className="block mt-1 text-sm text-muted-foreground">
                    Error ID: {error.digest}
                  </span>
                )}
              </AlertDescription>
            </Alert>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button onClick={reset} size="lg" className="min-w-[160px]">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
              <Link href="/cookie">
                <Button variant="outline" size="lg" className="min-w-[160px]">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Cookies
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="lg" className="min-w-[160px]">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Button>
              </Link>
            </div>

            {/* Help Section */}
            <Card className="text-left">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Cookie className="h-4 w-4" />
                      Cookie Issues
                    </h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Clear your browser cache</li>
                      <li>• Check your internet connection</li>
                      <li>• Try a different browser</li>
                      <li>• Disable browser extensions</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Technical Support
                    </h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Check our status page</li>
                      <li>• Contact support team</li>
                      <li>• View troubleshooting guide</li>
                      <li>• Report the issue</li>
                    </ul>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">
                    Still having issues? Contact our support team:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2 text-sm">
                    <span className="font-medium">Email:</span>
                    <a href="mailto:support@bangkeutaipro.com" className="text-primary hover:underline">
                      support@bangkeutaipro.com
                    </a>
                    <span className="hidden sm:block">•</span>
                    <span className="font-medium">Phone:</span>
                    <a href="tel:+1-555-0123" className="text-primary hover:underline">
                      +1 (555) 012-3456
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alternative Actions */}
            <div className="mt-8 space-y-4">
              <p className="text-muted-foreground">
                You can also try these alternative actions:
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Link href="/cookie/cookie-policy">
                  <Button variant="ghost" size="sm">
                    View Main Cookie Policy
                  </Button>
                </Link>
                <Link href="/cookie/consent-management">
                  <Button variant="ghost" size="sm">
                    Consent Management
                  </Button>
                </Link>
                <Link href="/privacy">
                  <Button variant="ghost" size="sm">
                    Privacy Policy
                  </Button>
                </Link>
                <Link href="/support">
                  <Button variant="ghost" size="sm">
                    Support Center
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}