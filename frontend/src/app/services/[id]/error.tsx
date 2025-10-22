// app/services/[id]/error.tsx
'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Home, RefreshCw, ArrowLeft } from "lucide-react"

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ServiceError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Service page error:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {/* Error Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-destructive/10 rounded-full mb-8">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>

          {/* Error Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Something went wrong
          </h1>

          {/* Error Description */}
          <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto">
            We encountered an error while loading this service page. This might be a temporary issue.
            Please try again or contact support if the problem persists.
          </p>

          {/* Error Details (only in development) */}
          {process.env.NODE_ENV === 'development' && (
            <Card className="mb-8 text-left">
              <CardHeader>
                <CardTitle className="text-lg">Error Details</CardTitle>
                <CardDescription>
                  This information is only shown in development mode
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm font-mono break-all">
                    {error.message}
                  </p>
                  {error.digest && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Digest: {error.digest}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button onClick={reset} size="lg" className="font-semibold">
              <RefreshCw className="mr-2 h-5 w-5" />
              Try Again
            </Button>

            <Button variant="outline" size="lg" asChild>
              <Link href="/services">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to Services
              </Link>
            </Button>

            <Button variant="outline" size="lg" asChild>
              <Link href="/">
                <Home className="mr-2 h-5 w-5" />
                Go Home
              </Link>
            </Button>
          </div>

          {/* Additional Help */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Need Help?</h3>
              <p className="text-muted-foreground mb-4">
                If you&apos;re experiencing persistent issues, our support team is here to help.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/support">
                    Contact Support
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/docs">
                    View Documentation
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
