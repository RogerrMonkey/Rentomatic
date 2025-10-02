import { LogoWithText } from "@/components/logo"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="animate-pulse mb-4">
          <LogoWithText size="lg" />
        </div>
        <div className="flex items-center justify-center space-x-2 mb-4">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <p className="text-muted-foreground animate-pulse">Loading amazing properties for you...</p>
      </div>
    </div>
  )
}
