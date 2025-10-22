// components/header.tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "./theme-toggle"
import { themeUtils, cn } from "@/lib/theme"
import { useAuth } from "@/lib/auth-context"
import { LogOut, Settings, User } from "lucide-react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Safely use auth context - handle case when AuthProvider is not available
  let user = null
  let isAuthenticated = false
  let logout = async () => { }

  try {
    const auth = useAuth()
    user = auth.user
    isAuthenticated = auth.isAuthenticated
    logout = auth.logout
  } catch {
    // AuthProvider not available, use default values
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold gradient-text">
            BangkeutAIPro
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/services" className="text-foreground/70 hover:text-foreground transition-colors">
              Services
            </Link>
            <Link href="/labs" className="text-foreground/70 hover:text-foreground transition-colors">
              Labs
            </Link>
            <Link href="/api-docs" className="text-foreground/70 hover:text-foreground transition-colors">
              API Docs
            </Link>
            <Link href="/support" className="text-foreground/70 hover:text-foreground transition-colors">
              Support
            </Link>
            <Link href="/blog" className="text-foreground/70 hover:text-foreground transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-foreground/70 hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />

            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Profile Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Button variant="ghost" asChild>
                  <Link href="/signin">Sign In</Link>
                </Button>
                <Button
                  className={cn(themeUtils.components.button.primary, 'font-medium')}
                  asChild
                >
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}

            <Button
              variant="outline"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              <div className="w-5 flex flex-col gap-1">
                <div className="h-0.5 w-full bg-current" />
                <div className="h-0.5 w-full bg-current" />
                <div className="h-0.5 w-full bg-current" />
              </div>
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-purple-700 border border-border shadow-lg p-4">
            <nav className="flex flex-col space-y-4">
              <Link href="/services" className="text-foreground/70 hover:text-foreground transition-colors">
                Services
              </Link>
              <Link href="/labs" className="text-foreground/70 hover:text-foreground transition-colors">
                Labs
              </Link>
              <Link href="/api-docs" className="text-foreground/70 hover:text-foreground transition-colors">
                API Docs
              </Link>
              <Link href="/support" className="text-foreground/70 hover:text-foreground transition-colors">
                Support
              </Link>
              <div className="pt-4 border-t flex flex-col space-y-2">
                {isAuthenticated && user ? (
                  <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button variant="outline" asChild>
                      <Link href="/signin">Sign In</Link>
                    </Button>
                    <Button
                      className={cn(themeUtils.components.button.primary, 'font-medium')}
                      asChild
                    >
                      <Link href="/signup">Sign Up</Link>
                    </Button>
                  </>
                )}
                {isAuthenticated && (
                  <div className="space-y-2">
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/dashboard">Dashboard</Link>
                    </Button>
                    <Button variant="outline" asChild className="w-full">
                      <Link href="/profile">Profile</Link>
                    </Button>
                    <Button variant="outline" onClick={handleLogout} className="w-full">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log Out
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}