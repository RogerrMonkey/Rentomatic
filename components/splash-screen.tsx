import React from 'react'
import { Logo } from './logo'

export function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8 animate-scale-in">
          <Logo size="lg" className="mx-auto animate-float" />
        </div>
        <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
          RentoMatic
        </h1>
        <p className="text-muted-foreground mt-2 animate-slide-in-up" style={{ animationDelay: '0.5s' }}>
          Your perfect accommodation awaits
        </p>
        <div className="flex justify-center mt-6 space-x-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  )
}
