// components/pricing-section.tsx
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Video, MessageCircle } from "lucide-react"

export function PricingSection() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackage(packageId)
    // Handle package selection logic here
  }

  return (
    <div className="space-y-16">
      {/* ChatGPT Plus Packages */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ChatGPT Plus Service Packages</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access the full power of ChatGPT with unlimited conversations and image generation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {chatGPTPlusPackages.map((pkg) => (
              <PricingCard
                key={pkg.id}
                {...pkg}
                isSelected={selectedPackage === pkg.id}
                onSelect={() => handleSelectPackage(pkg.id)}
                icon={<MessageCircle className="h-5 w-5" />}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Voice AI Credits Packages */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Voice AI Credits Packages</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Power your applications with our scalable Voice AI credits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {voiceAIPackages.map((pkg) => (
              <CreditPackageCard
                key={pkg.id}
                {...pkg}
                isSelected={selectedPackage === pkg.id}
                onSelect={() => handleSelectPackage(pkg.id)}
                icon={<Zap className="h-5 w-5" />}
              />
            ))}
          </div>
        </div>
      </section>

      {/* VideoAI Packages */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">VideoAI Packages</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create stunning videos effortlessly with our VideoAI service.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {videoAIPackages.map((pkg) => (
              <PricingCard
                key={pkg.id}
                {...pkg}
                isSelected={selectedPackage === pkg.id}
                onSelect={() => handleSelectPackage(pkg.id)}
                icon={<Video className="h-5 w-5" />}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// Types
interface PricingPackage {
  id: string
  title: string
  price: string
  originalPrice?: string
  duration: string
  features: string[]
  isPopular?: boolean
  badge?: string
  description?: string
}

interface CreditPackage {
  id: string
  title: string
  price: string
  credits: string
  duration: string
  value: string
  isPopular?: boolean
}

// Data
const chatGPTPlusPackages: PricingPackage[] = [
  {
    id: "chatgpt-daily",
    title: "Daily",
    price: "$0.28",
    originalPrice: "$0.28",
    duration: "1 day",
    features: [
      "Free choice of ChatGPT account",
      "Unlimited image generation",
      "Unlimited conversations"
    ]
  },
  {
    id: "chatgpt-weekly",
    title: "Weekly",
    price: "$0.96",
    originalPrice: "$1.20",
    duration: "7 days",
    features: [
      "Free choice of ChatGPT account",
      "Unlimited image generation",
      "Unlimited conversations"
    ],
    isPopular: true,
    badge: "Popular"
  },
  {
    id: "chatgpt-15days",
    title: "15 Days",
    price: "$1.76",
    originalPrice: "$2.20",
    duration: "15 days",
    features: [
      "Free choice of ChatGPT account",
      "Unlimited image generation",
      "Unlimited conversations"
    ]
  },
  {
    id: "chatgpt-monthly",
    title: "Monthly",
    price: "$2.88",
    originalPrice: "$3.56",
    duration: "30 days",
    features: [
      "Free choice of ChatGPT account",
      "Unlimited image generation",
      "Unlimited conversations"
    ]
  }
]

const voiceAIPackages: CreditPackage[] = [
  {
    id: "voice-200k",
    title: "200,000 Credits",
    price: "$4.00",
    credits: "200,000",
    duration: "30 days",
    value: "$1 / 50,000 credits"
  },
  {
    id: "voice-1m",
    title: "1,000,000 Credits",
    price: "$7.00",
    credits: "1,000,000",
    duration: "30 days",
    value: "$1 / 150,000 credits"
  },
  {
    id: "voice-3m",
    title: "3,000,000 Credits",
    price: "$15.00",
    credits: "3,000,000",
    duration: "30 days",
    value: "$1 / 200,000 credits"
  },
  {
    id: "voice-11m",
    title: "11,000,000 Credits",
    price: "$31.00",
    credits: "11,000,000",
    duration: "30 days",
    value: "$1 / 350,000 credits",
    isPopular: true
  },
  {
    id: "voice-50m",
    title: "50,000,000 Credits",
    price: "$111.00",
    credits: "50,000,000",
    duration: "180 days",
    value: "$1 / 450,000 credits"
  }
]

const videoAIPackages: PricingPackage[] = [
  {
    id: "videoai-daily",
    title: "Veo 1 Day",
    price: "$0.50",
    duration: "1 day",
    features: ["Unlimited video generation"],
    isPopular: true,
    badge: "Popular"
  }
]

// Pricing Card Component
interface PricingCardProps extends PricingPackage {
  isSelected: boolean
  onSelect: () => void
  icon?: React.ReactNode
}

function PricingCard({
  title,
  price,
  originalPrice,
  duration,
  features,
  isPopular,
  badge,
  isSelected,
  onSelect,
  icon
}: PricingCardProps) {
  return (
    <Card className={`relative transition-all duration-300 hover:scale-105 hover:shadow-lg ${isSelected ? 'ring-2 ring-primary border-primary' : ''
      } ${isPopular ? 'border-primary/20 shadow-lg' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge variant="secondary" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1">
            <Star className="h-3 w-3 mr-1 fill-current" />
            {badge || "Popular"}
          </Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-3xl font-bold text-foreground">{price}</span>
          {originalPrice && (
            <span className="text-lg text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{duration}</p>
      </CardHeader>

      <CardContent className="pb-4">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          size="lg"
          onClick={onSelect}
          variant={isSelected ? "default" : "outline"}
        >
          {isSelected ? "Selected" : "Select Package"}
        </Button>
      </CardFooter>
    </Card>
  )
}

// Credit Package Card Component
interface CreditPackageCardProps extends CreditPackage {
  isSelected: boolean
  onSelect: () => void
  icon?: React.ReactNode
}

function CreditPackageCard({
  title,
  price,
  credits,
  duration,
  value,
  isPopular,
  isSelected,
  onSelect,
  icon
}: CreditPackageCardProps) {
  return (
    <Card className={`relative transition-all duration-300 hover:scale-105 hover:shadow-lg ${isSelected ? 'ring-2 ring-primary border-primary' : ''
      } ${isPopular ? 'border-primary/20 shadow-lg' : ''}`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge variant="secondary" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Popular
          </Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-2xl font-bold text-foreground">{price}</span>
        </div>
      </CardHeader>

      <CardContent className="pb-4 text-center">
        <div className="space-y-2">
          <p className="text-lg font-semibold text-foreground">{credits} Credits</p>
          <p className="text-sm text-muted-foreground">{duration}</p>
          <p className="text-xs text-green-600 font-medium">{value}</p>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          size="lg"
          onClick={onSelect}
          variant={isSelected ? "default" : "outline"}
        >
          {isSelected ? "Selected" : "Select Package"}
        </Button>
      </CardFooter>
    </Card>
  )
}