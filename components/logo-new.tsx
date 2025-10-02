import React from 'react'
import { Home } from 'lucide-react'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
        <Home className="w-1/2 h-1/2 text-white" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
      </div>
    </div>
  )
}

interface LogoWithTextProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export function LogoWithText({ className = '', size = 'md', showText = true }: LogoWithTextProps) {
  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Logo size={size} />
      {showText && (
        <span className={`font-bold ${textSizeClasses[size]} bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent`}>
          RentoMatic
        </span>
      )}
    </div>
  )
}
