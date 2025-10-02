import { SignIn } from '@clerk/nextjs'
import { LogoWithText } from "@/components/logo"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-10 left-10 w-64 h-64 gradient-secondary rounded-full opacity-10 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 gradient-accent rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 animate-slide-in-up">
          <LogoWithText />
        </div>
        
        <div className="animate-scale-in">
          <SignIn 
            routing="hash"
            signUpUrl="/auth/signup"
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
