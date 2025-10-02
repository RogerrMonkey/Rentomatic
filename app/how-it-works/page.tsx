import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { Search, UserCheck, Home, Shield, AlertTriangle, CheckCircle, Eye, Phone, Lock, FileText } from "lucide-react"

const howItWorksSteps = [
  {
    icon: Search,
    title: "Search & Filter",
    description: "Use our advanced search filters to find properties that match your budget, location preferences, and amenities requirements.",
    details: ["Enter your preferred location", "Set your budget range", "Select required amenities", "View verified listings only"]
  },
  {
    icon: Eye,
    title: "Browse & Compare",
    description: "Browse through verified listings with detailed photos, descriptions, and reviews from previous tenants.",
    details: ["View high-quality photos", "Read detailed descriptions", "Check previous tenant reviews", "Compare multiple properties"]
  },
  {
    icon: UserCheck,
    title: "Connect & Visit",
    description: "Contact verified landlords directly through our secure messaging system and schedule property visits.",
    details: ["Message landlords securely", "Schedule property visits", "Ask questions directly", "Get instant responses"]
  },
  {
    icon: Home,
    title: "Book & Move In",
    description: "Complete your booking through our secure platform and move into your new home with peace of mind.",
    details: ["Secure online booking", "Transparent pricing", "Digital agreement", "24/7 support during move-in"]
  }
]

const safetyTips = [
  {
    icon: Shield,
    title: "Verification is Key",
    tips: [
      "Always verify landlord identity and property ownership documents",
      "Check for proper registration and legal compliance",
      "Ensure the property has necessary safety certifications",
      "Verify contact details and permanent address of landlord"
    ]
  },
  {
    icon: Eye,
    title: "Physical Inspection",
    tips: [
      "Always visit the property in person before booking",
      "Check all rooms, bathrooms, and common areas thoroughly",
      "Test electrical appliances and water supply",
      "Inspect for any structural issues or safety hazards"
    ]
  },
  {
    icon: FileText,
    title: "Documentation",
    tips: [
      "Read rental agreement carefully before signing",
      "Keep copies of all important documents",
      "Document property condition with photos",
      "Ensure all verbal agreements are in writing"
    ]
  },
  {
    icon: Lock,
    title: "Secure Payments",
    tips: [
      "Use only verified payment methods on our platform",
      "Never pay large amounts in cash without proper receipts",
      "Avoid paying full advance without seeing the property",
      "Keep records of all financial transactions"
    ]
  },
  {
    icon: Phone,
    title: "Stay Connected",
    tips: [
      "Share property details with family/friends",
      "Keep emergency contacts handy",
      "Report suspicious activities immediately",
      "Use our 24/7 support for any concerns"
    ]
  },
  {
    icon: AlertTriangle,
    title: "Red Flags to Avoid",
    tips: [
      "Properties priced significantly below market rate",
      "Landlords asking for full payment before property visit",
      "Unverified properties or landlords",
      "Pressure to make immediate decisions without inspection"
    ]
  }
]

const verificationProcess = [
  "Document Verification: We verify landlord identity and property ownership documents",
  "Physical Inspection: Our team conducts on-site property inspections",
  "Background Checks: Comprehensive background verification of property owners",
  "Legal Compliance: Ensuring all properties meet legal and safety standards",
  "Ongoing Monitoring: Regular quality checks and tenant feedback collection"
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <LogoWithText />
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-3">
              <ThemeToggle />
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-slide-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            How Rentomatic Works
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Finding safe, affordable student accommodation made simple. 
            Follow our step-by-step process and safety guidelines for a hassle-free experience.
          </p>
        </div>

        {/* How It Works Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Simple 4-Step Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From search to move-in, we've streamlined the entire process to make it as smooth as possible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="text-center animate-slide-in" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <Card className="glass-card">
                    <CardContent className="p-4">
                      <ul className="text-sm text-left space-y-2">
                        {step.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </section>

        {/* Our Verification Process */}
        <section className="mb-20">
          <Card className="glass-card animate-slide-in">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center space-x-2">
                <Shield className="w-6 h-6 text-primary" />
                <span>Our Verification Process</span>
              </CardTitle>
              <p className="text-muted-foreground">
                Every property and landlord goes through our rigorous 5-step verification process
              </p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                {verificationProcess.map((step, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-primary font-bold">{index + 1}</span>
                    </div>
                    <p className="text-sm">{step}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Safety Tips Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Safety Tips for Students</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your safety is our top priority. Follow these essential safety guidelines 
              to ensure a secure rental experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safetyTips.map((category, index) => {
              const Icon = category.icon
              return (
                <Card key={index} className="glass-card animate-slide-in hover:scale-105 transition-transform duration-300" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-lg">{category.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {category.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Emergency Contact Section */}
        <section className="mb-16">
          <Card className="glass-card bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 border-red-200 dark:border-red-800">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center space-x-2 text-red-600 dark:text-red-400">
                <AlertTriangle className="w-6 h-6" />
                <span>Emergency Guidelines</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <p className="text-muted-foreground">
                If you encounter any safety concerns, suspicious activities, or emergency situations:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold">Immediate Danger</h4>
                  <p className="text-sm text-muted-foreground">Call local emergency services</p>
                  <Button variant="destructive" size="sm">📞 100 / 112</Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Safety Concerns</h4>
                  <p className="text-sm text-muted-foreground">Contact our emergency helpline</p>
                  <Button variant="outline" size="sm">📞 1800-HELP-NOW</Button>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Non-Emergency</h4>
                  <p className="text-sm text-muted-foreground">Use our 24/7 support chat</p>
                  <Button variant="outline" size="sm">💬 Live Chat</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 animate-slide-in">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Safe Haven?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Now that you know how it works and how to stay safe, start your search for the perfect student accommodation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="animate-pulse hover:animate-none">
              <Link href="/search">Start Searching</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Have Questions?</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
