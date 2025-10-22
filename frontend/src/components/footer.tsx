// components/footer.tsx
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="logo mb-4">
              <Link href="/" className="text-2xl font-bold text-white">
                BangkeutAIPro
              </Link>
            </div>
            <p className="mb-6 max-w-md">
              Use AI services easily and cost-effectively with BangkeutAIPro. Enjoy ChatGPT Plus, Voice AI, and VideoAI at lower costs.
            </p>
            <div className="social-links flex space-x-4">
              <SocialLink href="#" label="Telegram" icon="telegram" />
              <SocialLink href="#" label="Zalo" icon="message-circle" />
              <SocialLink href="#" label="Facebook" icon="facebook" />
              <SocialLink href="#" label="WhatsApp" icon="message-square" />
              <SocialLink href="#" label="YouTube" icon="youtube" />
            </div>
          </div>

          {/* Services Section */}
          <FooterSection title="Services">
            <FooterLink href="/services/chatgpt-plus">ChatGPT Plus</FooterLink>
            <FooterLink href="/services/voice-ai">Voice AI</FooterLink>
            <FooterLink href="/services/video-ai">VideoAI</FooterLink>
            <FooterLink href="/services/ai-labs">AI Labs</FooterLink>
            <FooterLink href="/services/api-access">API Access</FooterLink>
            <FooterLink href="/services/enterprise">Enterprise</FooterLink>
          </FooterSection>

          {/* Support Section */}
          <FooterSection title="Support">
            <FooterLink href="/api-docs">API Documentation</FooterLink>
            <FooterLink href="/support">Support Portal</FooterLink>
            <FooterLink href="/support/payment-methods">Payment Methods</FooterLink>
            <FooterLink href="/support/payment-history">Payment History</FooterLink>
            <FooterLink href="/contact">Contact Support</FooterLink>
            <FooterLink href="/support/help-center">Help Center</FooterLink>
          </FooterSection>

          {/* Company Section */}
          <FooterSection title="Company">
            <FooterLink href="/about">About Us</FooterLink>
            <FooterLink href="/blog">Blog</FooterLink>
            <FooterLink href="/careers">Careers</FooterLink>
            <FooterLink href="/terms">Terms of Service</FooterLink>
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
          </FooterSection>
        </div>

        {/* Newsletter Section */}
        <Card className="mt-12 border-gray-800 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <h4 className="text-white font-bold text-lg">Stay Updated</h4>
                <p className="mt-2 text-sm">Get the latest AI insights and service updates.</p>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                <Input
                  type="email"
                  placeholder="Your email address"
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 w-full md:w-64"
                />
                <Button className="bg-primary-500 hover:bg-primary-600 text-white">
                  Subscribe
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">© 2025 BangkeutAIPro. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <FooterLink href="/privacy" className="text-sm">Privacy Policy</FooterLink>
            <FooterLink href="/terms" className="text-sm">Terms of Service</FooterLink>
            <FooterLink href="/cookie" className="text-sm">Cookie Policy</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Footer Section Component
interface FooterSectionProps {
  title: string
  children: React.ReactNode
}

function FooterSection({ title, children }: FooterSectionProps) {
  return (
    <div>
      <h4 className="text-white font-bold mb-4">{title}</h4>
      <ul className="space-y-2">
        {children}
      </ul>
    </div>
  )
}

// Footer Link Component
interface FooterLinkProps {
  href: string
  children: React.ReactNode
  className?: string
}

function FooterLink({ href, children, className = "" }: FooterLinkProps) {
  return (
    <li>
      <Link
        href={href}
        className={`hover:text-white transition-colors ${className}`}
      >
        {children}
      </Link>
    </li>
  )
}

// Social Link Component
interface SocialLinkProps {
  href: string
  label: string
  icon: string
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'telegram':
        return '📢'
      case 'message-circle':
        return '💬'
      case 'facebook':
        return '👍'
      case 'message-square':
        return '💬'
      case 'youtube':
        return '🎥'
      default:
        return '🔗'
    }
  }

  return (
    <Link
      href={href}
      className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-500 transition-colors"
      aria-label={label}
    >
      <span className="text-sm">{getIcon(icon)}</span>
    </Link>
  )
}