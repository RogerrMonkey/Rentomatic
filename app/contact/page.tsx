import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { Mail, Phone, MapPin, Clock, MessageSquare, HeadphonesIcon, Send } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Phone Support",
    description: "24/7 helpline for urgent queries",
    contact: "+91 1800-RENT-NOW",
    available: "Available 24/7"
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "For detailed queries and feedback",
    contact: "support@rentomatic.com",
    available: "Response within 2 hours"
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Instant support for quick questions",
    contact: "Chat with us",
    available: "Available 24/7"
  },
  {
    icon: HeadphonesIcon,
    title: "WhatsApp",
    description: "Quick support via WhatsApp",
    contact: "+91 98765-43210",
    available: "Mon-Sun 6AM-12AM"
  }
]

const offices = [
  {
    city: "Mumbai",
    address: "WeWork BKC, G Block, Plot C-20, Bandra Kurla Complex, Mumbai - 400051",
    phone: "+91 22 4567 8900",
    email: "mumbai@rentomatic.com"
  },
  {
    city: "Delhi",
    address: "91springboard, 68, Circular Road, Golf Course, DLF Phase 2, Gurugram - 122002",
    phone: "+91 11 4567 8900",
    email: "delhi@rentomatic.com"
  },
  {
    city: "Bangalore",
    address: "Embassy Tech Village, Outer Ring Road, Devarabeesanahalli, Bangalore - 560103",
    phone: "+91 80 4567 8900",
    email: "bangalore@rentomatic.com"
  }
]

export default function ContactPage() {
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
              <Link href="/faq" className="text-sm font-medium hover:text-primary transition-colors">
                FAQ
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
            Get in Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions, feedback, or need assistance? We're here to help! 
            Reach out through any of our contact methods below.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="glass-card animate-slide-in">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center space-x-2">
                  <Send className="w-6 h-6 text-primary" />
                  <span>Send us a Message</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Full Name *</label>
                    <Input placeholder="Enter your full name" className="glass-input" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email Address *</label>
                    <Input type="email" placeholder="Enter your email" className="glass-input" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone Number</label>
                    <Input type="tel" placeholder="Enter your phone number" className="glass-input" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Subject Category *</label>
                    <Select>
                      <SelectTrigger className="glass-input">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="booking">Booking Support</SelectItem>
                        <SelectItem value="technical">Technical Issue</SelectItem>
                        <SelectItem value="landlord">Landlord Support</SelectItem>
                        <SelectItem value="complaint">Complaint</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Message *</label>
                  <Textarea 
                    placeholder="Tell us how we can help you..."
                    className="glass-input min-h-32 resize-none"
                  />
                </div>

                <Button size="lg" className="w-full animate-pulse hover:animate-none">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Methods */}
          <div className="space-y-6">
            <div className="animate-slide-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-2xl font-bold mb-6">Contact Methods</h2>
              <div className="space-y-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Card key={index} className="glass-card hover:scale-105 transition-transform duration-300">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">{method.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                            <p className="text-sm font-medium text-primary">{method.contact}</p>
                            <p className="text-xs text-muted-foreground">{method.available}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Quick Info */}
            <Card className="glass-card animate-slide-in" style={{ animationDelay: "0.4s" }}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Business Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="pt-2 border-t border-border/50">
                  <p className="text-muted-foreground text-xs">
                    Emergency support available 24/7
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Office Locations */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Offices</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <Card key={index} className="glass-card animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{office.city}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{office.address}</p>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-sm">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>{office.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Mail className="w-4 h-4 text-primary" />
                      <span>{office.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Emergency Support */}
        <section className="mt-16 text-center bg-gradient-to-r from-red-500/10 via-orange-500/10 to-red-500/10 rounded-2xl p-8 animate-slide-in">
          <h2 className="text-2xl font-bold mb-4 text-red-600 dark:text-red-400">Emergency Support</h2>
          <p className="text-muted-foreground mb-6">
            For urgent safety concerns or emergency situations, please contact us immediately.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="destructive" size="lg">
              <Phone className="w-4 h-4 mr-2" />
              Emergency Helpline: 1800-HELP-NOW
            </Button>
            <Button variant="outline" size="lg">
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp: +91 98765-00000
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
