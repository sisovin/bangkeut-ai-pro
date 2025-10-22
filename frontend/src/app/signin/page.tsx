// app/signin/page.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, ArrowLeft } from "lucide-react"
import { LoginForm } from "@/components/auth"
import ResponsiveLayout from '@/components/responsive'

export default function SigninPage() {
  const [isSuccess, setIsSuccess] = useState(false)

  const handleLoginSuccess = () => {
    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <ResponsiveLayout>
        <div className="min-h-screen flex items-center justify-center theme-gradient p-4">
          <Card className="w-full max-w-md border-2 shadow-lg backdrop-blur-sm bg-card/95">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                <div>
                  <h2 className="text-2xl font-bold text-green-700 dark:text-green-400">Welcome Back!</h2>
                  <p className="text-muted-foreground mt-2">
                    You have successfully signed in to Bangkeut AI Pro.
                  </p>
                </div>
                <Button asChild className="w-full">
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </ResponsiveLayout>
    )
  }

  return (
    <ResponsiveLayout>
      <div className="min-h-screen theme-gradient">
        {/* Header */}
        <header className="p-4">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto space-y-6">
            {/* Hero Section */}
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
              <p className="text-muted-foreground">
                Sign in to your account to continue building amazing AI applications
              </p>
            </div>

            {/* Signin Form */}
            <div className="flex justify-center">
              <LoginForm onSuccess={handleLoginSuccess} redirectTo="/dashboard" />
            </div>
          </div>
        </main>
      </div>
    </ResponsiveLayout>
  )
}
