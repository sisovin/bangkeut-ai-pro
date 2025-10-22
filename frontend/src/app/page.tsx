// app/page.tsx
"use client"

import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { PricingSection } from "@/components/pricing-section"
import ResponsiveLayout from '@/components/responsive'

export default function Home() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleServiceSelect = (_serviceId: string) => {
    // You can implement navigation to service details or open a modal
    // For example: router.push(`/services/${serviceId}`)
  }
  return (
    <ResponsiveLayout>
      <HeroSection />
      <ServicesSection onServiceSelect={handleServiceSelect} />
      <PricingSection />
      <WhyChooseSection />
    </ResponsiveLayout>
  )
}

function WhyChooseSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose BangkeutAIPro?</h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-muted-foreground mb-8">
            At BangkeutAIPro, our mission is to provide powerful AI services in an easy and cost-effective way. We help you innovate without the high costs.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-8 h-8 bg-primary rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-2">Powerful AI</h3>
              <p className="text-muted-foreground">Access cutting-edge AI models and tools</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-8 h-8 bg-primary rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-2">Cost Effective</h3>
              <p className="text-muted-foreground">Premium AI services at affordable prices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <div className="w-8 h-8 bg-primary rounded-full" />
              </div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Expert help whenever you need it</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}