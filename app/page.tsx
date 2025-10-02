import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Users, Shield, Search, Star, Zap, Heart } from "lucide-react"
import Link from "next/link"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-50 transition-all-smooth">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <LogoWithText />
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/search" className="text-muted-foreground hover:text-primary transition-all-smooth">
              Find Accommodation
            </Link>
            <Link href="/list-property" className="text-muted-foreground hover:text-primary transition-all-smooth">
              List Property
            </Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-all-smooth">
              About
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <UserProfile />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full opacity-20 animate-float blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full opacity-20 animate-float blur-3xl" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <Badge variant="secondary" className="mb-4 animate-slide-in-up glass">
            🎓 Built by Students, for Students
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Find Your Perfect
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent"> Student Accommodation</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            Discover verified, student-friendly accommodations across India. Safe, reliable, and designed specifically
            for your educational journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" className="text-lg px-8 bg-gradient-to-r from-emerald-600 to-emerald-500 transition-all-smooth hover:scale-105 shadow-elegant" asChild>
              <Link href="/search">
                <Search className="mr-2 h-5 w-5" />
                Start Searching
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 transition-all-smooth hover:scale-105 glass" asChild>
              <Link href="/list-property">List Your Property</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 animate-slide-in-up">Why Choose RentoMatic?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              We understand the unique challenges students face when finding accommodation in a new city.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center transition-all-smooth hover:scale-105 shadow-soft hover:shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Verified Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  All properties are verified by our team to ensure authenticity and prevent scams.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center transition-all-smooth hover:scale-105 shadow-soft hover:shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Student-Focused</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Filters and features designed specifically for student needs and budgets.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center transition-all-smooth hover:scale-105 shadow-soft hover:shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <CardTitle>Location-Based</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Find accommodations near your college with distance and transport information.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent mb-2">10K+</div>
              <p className="text-muted-foreground">Happy Students</p>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent mb-2">500+</div>
              <p className="text-muted-foreground">Verified Properties</p>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent mb-2">50+</div>
              <p className="text-muted-foreground">Cities Covered</p>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent mb-2">4.8★</div>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-emerald-100 opacity-50"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="animate-float mb-6">
            <Heart className="h-16 w-16 text-primary mx-auto" />
          </div>
          <h2 className="text-3xl font-bold mb-4 animate-slide-in-up">Ready to Find Your Home Away From Home?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Join thousands of students who have found their perfect accommodation through RentoMatic.
          </p>
          <Button size="lg" className="text-lg px-8 bg-gradient-to-r from-emerald-600 to-emerald-500 transition-all-smooth hover:scale-105 shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.2s' }} asChild>
            <Link href="/auth/signup">
              <Zap className="mr-2 h-5 w-5" />
              Get Started Today
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t bg-gradient-to-br from-muted/30 via-accent/10 to-primary/10 backdrop-blur-sm py-16 px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <LogoWithText className="mb-6" />
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Making student accommodation search simple, safe, and reliable across India. 
                Join thousands of students who have found their perfect home with Rentomatic.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="text-primary text-sm">📘</span>
                </div>
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="text-primary text-sm">🐦</span>
                </div>
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="text-primary text-sm">📷</span>
                </div>
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="text-primary text-sm">💼</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">For Students</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="/search" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>🔍</span>
                    <span>Search Accommodation</span>
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>📋</span>
                    <span>How It Works & Safety</span>
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>❓</span>
                    <span>FAQ</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">For Landlords</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="/list-property" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>🏠</span>
                    <span>List Property</span>
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>📊</span>
                    <span>Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>⚙️</span>
                    <span>Admin Panel</span>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>ℹ️</span>
                    <span>About Us</span>
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>📞</span>
                    <span>Contact Us</span>
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-primary transition-colors flex items-center space-x-2">
                    <span>🔒</span>
                    <span>Privacy Policy</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 p-6 bg-background/50 rounded-2xl border border-border/50">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">50K+</div>
              <div className="text-xs text-muted-foreground">Happy Students</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">10K+</div>
              <div className="text-xs text-muted-foreground">Verified Properties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">500+</div>
              <div className="text-xs text-muted-foreground">Partner Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-1">99.8%</div>
              <div className="text-xs text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-2xl p-6 mb-8 border border-red-200 dark:border-red-800">
            <div className="text-center">
              <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center justify-center space-x-2">
                <span>🚨</span>
                <span>Emergency Support</span>
              </h4>
              <p className="text-sm text-muted-foreground mb-3">Available 24/7 for urgent safety concerns</p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <span className="text-sm font-medium">📞 1800-HELP-NOW</span>
                <span className="text-sm font-medium">💬 support@rentomatic.com</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              <p>&copy; 2025 Rentomatic. All rights reserved. Made with ❤️ for students across India.</p>
            </div>
            <div className="flex items-center space-x-6 text-xs text-muted-foreground">
              <span>🔒 SSL Secured</span>
              <span>✅ Verified Platform</span>
              <span>🛡️ Student Protected</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
