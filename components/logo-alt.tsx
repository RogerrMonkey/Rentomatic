import React from 'react'
import { Building2, MapPin } from 'lucide-react'

interface LogoAltProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function LogoAlt({ className = '', size = 'md' }: LogoAltProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }

  return (
    <div className={`${sizeClasses[size]} ${className} relative`}>
      <div className="w-full h-full bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 rounded-xl flex items-center justify-center shadow-lg border border-emerald-400/20">
        <Building2 className="w-3/5 h-3/5 text-white drop-shadow-sm" strokeWidth={2.5} />
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full animate-ping"></div>
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-orange-400 rounded-full"></div>
      </div>
    </div>
  )
}

export function LogoWithTextAlt({ className = '', size = 'md', showText = true }: { className?: string; size?: 'sm' | 'md' | 'lg'; showText?: boolean }) {
  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <LogoAlt size={size} />
      {showText && (
        <div className="flex flex-col">
          <span className={`font-bold ${textSizeClasses[size]} bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent leading-none`}>
            RentoMatic
          </span>
          <span className="text-xs text-muted-foreground font-medium tracking-wide">
            Find Your Home
          </span>
        </div>
      )}
    </div>
  )
}
