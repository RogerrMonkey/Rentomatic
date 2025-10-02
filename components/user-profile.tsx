'use client'

import { UserButton, useUser, SignInButton } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { User } from 'lucide-react'

export function UserProfile() {
  const { isSignedIn, user, isLoaded } = useUser()

  if (!isLoaded) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-muted animate-pulse rounded-full"></div>
      </div>
    )
  }

  if (!isSignedIn) {
    return (
      <div className="flex items-center space-x-2">
        <SignInButton>
          <Button variant="outline" size="sm" className="transition-all-smooth hover:scale-105">
            <User className="w-4 h-4 mr-2" />
            Sign In
          </Button>
        </SignInButton>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-3">
      <span className="text-sm text-muted-foreground hidden sm:block">
        Welcome, {user.firstName || user.emailAddresses[0].emailAddress}
      </span>
      <UserButton 
        appearance={{
          elements: {
            avatarBox: "w-8 h-8 rounded-full border border-border/50 hover:scale-105 transition-all",
            userButtonPopoverCard: "shadow-elegant bg-card/90 backdrop-blur-sm border border-border/50",
            userButtonPopoverActionButton: "hover:bg-muted/50 transition-all",
          }
        }}
        afterSignOutUrl="/"
      />
    </div>
  )
}
