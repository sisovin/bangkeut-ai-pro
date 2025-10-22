// components/hero-section.tsx (Minimal Version)
"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onSignUp?: () => void
  onSignIn?: () => void
}

export function HeroSection({ onSignUp, onSignIn }: HeroSectionProps) {
  return (
    <section className="gradient-bg text-white py-16 md:py-24 w-full">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Use AI Services Easily and Cost-Effectively
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Access powerful AI tools like ChatGPT Plus, Voice AI, and VideoAI at affordable prices.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button
            onClick={onSignUp}
            className="px-8 py-3 bg-white text-blue-600 hover:bg-gray-100 transition-colors font-semibold rounded-lg"
            size="lg"
          >
            Sign Up Now
          </Button>
          <Button
            onClick={onSignIn}
            variant="outline"
            className="px-8 py-3 bg-transparent border-2 border-white text-white hover:bg-white/10 transition-colors font-semibold rounded-lg"
            size="lg"
          >
            Sign In
          </Button>
        </div>
      </div>
    </section>
  )
}