import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { Shield, Eye, Lock, UserCheck, Database, FileText, Clock, Mail } from "lucide-react"

const privacySections = [
  {
    icon: Database,
    title: "Information We Collect",
    content: [
      {
        subtitle: "Personal Information",
        details: [
          "Name, email address, phone number, and date of birth",
          "Educational institution details and student ID verification",
          "Government-issued ID documents for verification purposes",
          "Payment information (processed securely through our payment partners)"
        ]
      },
      {
        subtitle: "Property-Related Information",
        details: [
          "Search preferences and saved properties",
          "Communication with landlords through our platform",
          "Booking and transaction history",
          "Reviews and ratings you provide"
        ]
      },
      {
        subtitle: "Technical Information",
        details: [
          "IP address, browser type, and device information",
          "Usage data and interaction with our platform",
          "Location data (with your permission) for better search results",
          "Cookies and similar tracking technologies"
        ]
      }
    ]
  },
  {
    icon: UserCheck,
    title: "How We Use Your Information",
    content: [
      {
        subtitle: "Core Services",
        details: [
          "Facilitate property search and booking processes",
          "Verify user identity and maintain platform safety",
          "Enable communication between students and landlords",
          "Process payments and maintain transaction records"
        ]
      },
      {
        subtitle: "Platform Improvement",
        details: [
          "Personalize your experience and improve our services",
          "Analyze usage patterns to enhance platform functionality",
          "Develop new features based on user needs",
          "Ensure platform security and prevent fraud"
        ]
      },
      {
        subtitle: "Communication",
        details: [
          "Send important updates about your bookings",
          "Provide customer support and respond to inquiries",
          "Share relevant property recommendations",
          "Send promotional content (with your consent)"
        ]
      }
    ]
  },
  {
    icon: Eye,
    title: "Information Sharing",
    content: [
      {
        subtitle: "With Your Consent",
        details: [
          "Share your contact details with landlords when you express interest",
          "Display your reviews and ratings (with your name) to help other students",
          "Share information as required for booking confirmations"
        ]
      },
      {
        subtitle: "Service Providers",
        details: [
          "Payment processing companies for secure transactions",
          "Identity verification services for platform safety",
          "Customer support and communication tools",
          "Analytics services to improve our platform"
        ]
      },
      {
        subtitle: "Legal Requirements",
        details: [
          "Comply with applicable laws and regulations",
          "Respond to legal requests from authorities",
          "Protect our rights and prevent fraudulent activities",
          "Enforce our terms of service and user agreements"
        ]
      }
    ]
  },
  {
    icon: Lock,
    title: "Data Security",
    content: [
      {
        subtitle: "Security Measures",
        details: [
          "End-to-end encryption for sensitive data transmission",
          "Secure servers with regular security updates and monitoring",
          "Multi-factor authentication for account protection",
          "Regular security audits and penetration testing"
        ]
      },
      {
        subtitle: "Access Controls",
        details: [
          "Strict access controls for our employees and contractors",
          "Regular training on data protection and privacy practices",
          "Secure data backup and disaster recovery procedures",
          "Compliance with industry-standard security frameworks"
        ]
      }
    ]
  },
  {
    icon: FileText,
    title: "Your Rights",
    content: [
      {
        subtitle: "Data Access and Control",
        details: [
          "Access and download your personal data at any time",
          "Update or correct your information through your account",
          "Request deletion of your account and associated data",
          "Opt-out of promotional communications and marketing"
        ]
      },
      {
        subtitle: "Privacy Choices",
        details: [
          "Control what information is visible to other users",
          "Manage cookie preferences and tracking settings",
          "Choose communication preferences for notifications",
          "Request restriction of processing in certain circumstances"
        ]
      }
    ]
  },
  {
    icon: Clock,
    title: "Data Retention",
    content: [
      {
        subtitle: "Retention Periods",
        details: [
          "Account data: Retained while your account is active",
          "Transaction records: 7 years for financial compliance",
          "Communication logs: 3 years for dispute resolution",
          "Analytics data: Anonymized after 2 years"
        ]
      },
      {
        subtitle: "Deletion Process",
        details: [
          "Automatic deletion of expired data according to our policies",
          "Secure deletion methods to prevent data recovery",
          "Retention of minimal data for legal and safety purposes",
          "Regular audits to ensure proper data lifecycle management"
        ]
      }
    ]
  }
]

export default function PrivacyPage() {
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
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Privacy Policy
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your privacy matters to us. This policy explains how we collect, use, and protect 
            your personal information when you use Rentomatic.
          </p>
          <div className="mt-6 text-sm text-muted-foreground">
            <p>Last updated: September 10, 2025</p>
            <p>Effective date: September 10, 2025</p>
          </div>
        </div>

        {/* Introduction */}
        <Card className="glass-card mb-12 animate-slide-in">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Introduction</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Welcome to Rentomatic ("we," "our," or "us"). We are committed to protecting your privacy 
                and ensuring the security of your personal information. This Privacy Policy explains how 
                we collect, use, disclose, and safeguard your information when you use our platform.
              </p>
              <p>
                By using Rentomatic, you agree to the collection and use of information in accordance 
                with this policy. If you do not agree with our policies and practices, please do not 
                use our services.
              </p>
              <p>
                This policy applies to all users of our platform, including students, landlords, 
                and visitors to our website.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Sections */}
        <div className="space-y-12">
          {privacySections.map((section, sectionIndex) => {
            const Icon = section.icon
            return (
              <section key={sectionIndex} className="animate-slide-in" style={{ animationDelay: `${sectionIndex * 0.1}s` }}>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3 text-2xl">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <span>{section.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {section.content.map((subsection, subIndex) => (
                      <div key={subIndex}>
                        <h3 className="text-lg font-semibold mb-3">{subsection.subtitle}</h3>
                        <ul className="space-y-2">
                          {subsection.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start space-x-2 text-muted-foreground">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </section>
            )
          })}
        </div>

        {/* Cookies Policy */}
        <section className="mt-16">
          <Card className="glass-card animate-slide-in">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3 text-2xl">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <span>Cookies and Tracking Technologies</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                We use cookies and similar tracking technologies to enhance your experience on our platform:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Essential Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Required for basic platform functionality, security, and user authentication.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Help us understand how users interact with our platform to improve services.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Preference Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Remember your settings and preferences for a personalized experience.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Marketing Cookies</h4>
                  <p className="text-sm text-muted-foreground">
                    Used to deliver relevant advertisements (only with your consent).
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section className="mt-16">
          <Card className="glass-card animate-slide-in bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center space-x-3 text-2xl">
                <Mail className="w-6 h-6 text-primary" />
                <span>Contact Us About Privacy</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Data Protection Officer</h4>
                  <p className="text-sm text-muted-foreground">Email: privacy@rentomatic.com</p>
                  <p className="text-sm text-muted-foreground">Phone: +91 1800-PRIVACY</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Legal Department</h4>
                  <p className="text-sm text-muted-foreground">Email: legal@rentomatic.com</p>
                  <p className="text-sm text-muted-foreground">Response time: Within 48 hours</p>
                </div>
              </div>
              <div className="pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground">
                  We are committed to resolving privacy concerns promptly and transparently. 
                  Your privacy rights are important to us.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Changes to Policy */}
        <section className="mt-16">
          <Card className="glass-card animate-slide-in">
            <CardHeader>
              <CardTitle className="text-xl">Changes to This Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices 
                or for other operational, legal, or regulatory reasons.
              </p>
              <p>
                When we make changes, we will notify you by updating the "Last updated" date at the top 
                of this policy and, for significant changes, we will provide additional notice such as 
                email notifications or prominent notices on our platform.
              </p>
              <p>
                We encourage you to review this Privacy Policy periodically to stay informed about 
                how we are protecting your information.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
