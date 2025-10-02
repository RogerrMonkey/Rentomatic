import { SignUp } from '@clerk/nextjs'
import { LogoWithText } from "@/components/logo"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-full opacity-20 animate-float blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/20 dark:to-blue-800/20 rounded-full opacity-20 animate-float blur-3xl" style={{ animationDelay: '2s' }}></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-slide-in-up">
          <LogoWithText />
        </div>
        
        <div className="animate-scale-in">
          <SignUp 
            routing="hash"
            signInUrl="/auth/login"
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "shadow-elegant bg-card/50 backdrop-blur-sm border border-border/50",
                headerTitle: "text-foreground",
                headerSubtitle: "text-muted-foreground",
                socialButtonsBlockButton: "border border-border/50 hover:bg-muted/50 transition-all",
                formButtonPrimary: "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:scale-105 transition-all",
                formFieldInput: "bg-background/50 border-border/50 focus:border-emerald-500 transition-all",
                footerActionLink: "text-emerald-600 hover:text-emerald-500",
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}
