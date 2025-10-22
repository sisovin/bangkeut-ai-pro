"use client"

import { SignupForm } from "@/components/auth"
import ResponsiveLayout from '@/components/responsive'

export default function SignupPage() {
  return (
    <ResponsiveLayout>
      <div className="min-h-screen flex items-center justify-center p-4">
        <SignupForm redirectTo="/dashboard" />
      </div>
    </ResponsiveLayout>
  )
}
