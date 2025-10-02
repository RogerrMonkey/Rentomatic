import DatabaseTest from '@/components/database-test'
import { LogoWithText } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { UserProfile } from '@/components/user-profile'
import Link from 'next/link'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="transition-all-smooth hover:scale-105">
            <LogoWithText />
          </Link>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Database Test Page</h1>
          <p className="text-muted-foreground">
            Test your Firebase database connection and operations
          </p>
        </div>

        <DatabaseTest />
        
        <div className="mt-8 text-center">
          <Link 
            href="/" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
