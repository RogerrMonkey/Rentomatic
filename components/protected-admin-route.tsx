import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

interface ProtectedAdminRouteProps {
  children: React.ReactNode
}

export default async function ProtectedAdminRoute({ children }: ProtectedAdminRouteProps) {
  const user = await currentUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Check if user has admin role - you can customize this logic
  // For now, we'll check if the user's email is in an admin list
  // In production, you'd typically store this in your database
  const adminEmails = [
    'admin@rentomatic.com',
    // Add more admin emails as needed
  ]
  
  const isAdmin = adminEmails.includes(user.emailAddresses[0]?.emailAddress || '') ||
                  user.publicMetadata?.role === 'admin'

  if (!isAdmin) {
    redirect('/dashboard')
  }

  return <>{children}</>
}
