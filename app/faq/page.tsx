import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { ChevronDown, HelpCircle, Search, Shield, CreditCard, Home, Users } from "lucide-react"

const faqCategories = [
  {
    icon: Search,
    title: "Search & Booking",
    faqs: [
      {
        question: "How do I search for accommodation?",
        answer: "Use our search filters to specify your preferred location, budget, and amenities. Our advanced search algorithm will show you the best matches based on your criteria."
      },
      {
        question: "Is booking through Rentomatic free?",
        answer: "Yes! Searching and booking accommodation through Rentomatic is completely free for students. We charge a small commission to landlords only when a successful booking is made."
      },
      {
        question: "Can I view properties before booking?",
        answer: "Absolutely! We encourage students to visit properties before making any commitments. You can schedule visits directly through our platform or contact landlords via our messaging system."
      },
      {
        question: "What if I need to cancel my booking?",
        answer: "Cancellation policies vary by property. Check the specific cancellation terms in your booking confirmation. Most landlords offer flexible cancellation up to 48 hours before move-in."
      }
    ]
  },
  {
    icon: Shield,
    title: "Safety & Verification",
    faqs: [
      {
        question: "How do you verify properties and landlords?",
        answer: "Every property undergoes a rigorous verification process including document verification, physical inspection, and landlord background checks. We also verify ownership documents and safety certifications."
      },
      {
        question: "What safety measures do you have in place?",
        answer: "We conduct thorough background checks on all landlords, verify property documents, provide 24/7 customer support, and maintain an emergency contact system for students."
      },
      {
        question: "What if I face issues with my landlord?",
        answer: "Our support team is available 24/7 to help resolve any disputes. We have established protocols to handle complaints and ensure student rights are protected."
      }
    ]
  },
  {
    icon: CreditCard,
    title: "Payments & Pricing",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major debit/credit cards, UPI, net banking, and digital wallets. All payments are processed through secure, encrypted gateways."
      },
      {
        question: "Are there any hidden charges?",
        answer: "No hidden charges ever! The price you see is the price you pay. Any additional costs like security deposits or maintenance charges are clearly mentioned in the listing."
      },
      {
        question: "When do I need to pay?",
        answer: "Payment schedules vary by property. Some require full payment upfront, while others offer monthly payment options. Check the payment terms in each listing."
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use bank-grade encryption and comply with all PCI DSS standards. We never store your complete payment information on our servers."
      }
    ]
  },
  {
    icon: Home,
    title: "For Landlords",
    faqs: [
      {
        question: "How can I list my property?",
        answer: "Simply click on 'List Property' and fill out the required information. Our team will verify your property within 24-48 hours and it will go live on the platform."
      },
      {
        question: "What commission do you charge?",
        answer: "We charge a competitive commission only when a successful booking is made. There are no upfront costs or listing fees."
      },
      {
        question: "How do I communicate with potential tenants?",
        answer: "Our built-in messaging system allows secure communication between landlords and students. You can also schedule property visits and share additional information."
      }
    ]
  },
  {
    icon: Users,
    title: "Account & Support",
    faqs: [
      {
        question: "How do I create an account?",
        answer: "Click on 'Sign Up' and provide your basic information. You can sign up using your email, phone number, or social media accounts like Google or Facebook."
      },
      {
        question: "I forgot my password. What should I do?",
        answer: "Click on 'Forgot Password' on the login page and follow the instructions. You'll receive a password reset link via email or SMS."
      },
      {
        question: "How can I contact customer support?",
        answer: "You can reach us through our 24/7 support chat, email us at support@rentomatic.com, or call our helpline. We're always here to help!"
      },
      {
        question: "Can I update my profile information?",
        answer: "Yes, you can update your profile information anytime from your account dashboard. Keep your information current for the best experience."
      }
    ]
  }
]

export default function FAQPage() {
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
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions about using Rentomatic. Can't find what you're looking for? 
            Contact our support team for personalized help.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Search for answers..."
              className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <section key={categoryIndex} className="animate-slide-in" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
                <div className="flex items-center space-x-3 mb-8">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>
                
                <div className="grid gap-4">
                  {category.faqs.map((faq, faqIndex) => (
                    <Card key={faqIndex} className="glass-card hover:shadow-lg transition-all duration-300 group">
                      <CardHeader className="cursor-pointer">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg font-medium group-hover:text-primary transition-colors">
                            {faq.question}
                          </CardTitle>
                          <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:rotate-180" />
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        {/* Contact Support Section */}
        <section className="mt-16 text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 animate-slide-in">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to help you with any questions or concerns. 
            We're committed to making your experience with Rentomatic as smooth as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="animate-pulse hover:animate-none">
              <Link href="/contact">Contact Support</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/search">Start Searching</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
