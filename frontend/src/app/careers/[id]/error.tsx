// app/careers/[id]/error.tsx
'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Home, RefreshCw, ArrowLeft, Briefcase } from "lucide-react"

interface CareerErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function CareerError({ error, reset }: CareerErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Career page error:', error)
  }, [error])

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/careers" className="hover:text-foreground">Careers</Link>
            <span>/</span>
            <span className="text-destructive">Error</span>
          </nav>
        </div>
      </div>

      {/* Error Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Error Icon */}
            <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <AlertTriangle className="h-12 w-12 text-destructive" />
            </div>

            {/* Error Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Career Position Not Found
            </h1>

            {/* Error Message */}
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We couldn&apos;t find the career position you&apos;re looking for.
              It may have been removed or the link might be incorrect.
            </p>

            {/* Error Details (only in development) */}
            {process.env.NODE_ENV === 'development' && (
              <Card className="mb-8 text-left">
                <CardHeader>
                  <CardTitle className="text-lg text-destructive">Error Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="text-sm bg-muted p-4 rounded-md overflow-auto">
                    {error.message}
                    {error.stack && (
                      <>
                        {'\n\n'}
                        {error.stack}
                      </>
                    )}
                  </pre>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button onClick={reset} className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Try Again
              </Button>

              <Link href="/careers">
                <Button variant="outline" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Careers
                </Button>
              </Link>

              <Link href="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Go Home
                </Button>
              </Link>
            </div>

            {/* Related Content Suggestion */}
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Explore Other Opportunities</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  While you&apos;re here, check out our other open positions.
                </p>
                <Link href="/careers">
                  <Button>
                    <Briefcase className="h-4 w-4 mr-2" />
                    View All Positions
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Positions */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">
              Featured Positions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Placeholder cards for featured positions */}
              {[
                { title: "Senior AI Engineer", location: "Remote", type: "Full-time" },
                { title: "ML Researcher", location: "Hanoi", type: "Full-time" },
                { title: "Frontend Developer", location: "Ho Chi Minh", type: "Full-time" }
              ].map((position, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary/40">
                        {position.title.charAt(0)}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-semibold line-clamp-1">{position.title}</h3>
                      <p className="text-sm text-muted-foreground">{position.location}</p>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs bg-muted px-2 py-1 rounded">{position.type}</span>
                        <span className="text-xs text-muted-foreground">Recently posted</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/careers">
                <Button>
                  View All Open Positions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}