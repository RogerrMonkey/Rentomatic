import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { Users, Shield, Heart, Target, CheckCircle, Star } from "lucide-react"

const teamMembers = [
  {
    name: "Priya Sharma",
    role: "Founder & CEO",
    bio: "Former student who experienced the struggles of finding safe, affordable accommodation firsthand.",
    image: "PS"
  },
  {
    name: "Rajesh Kumar",
    role: "CTO",
    bio: "Tech enthusiast with 8+ years experience building scalable platforms for students.",
    image: "RK"
  },
  {
    name: "Anjali Singh",
    role: "Head of Operations",
    bio: "Ensures smooth operations and maintains quality standards across all listings.",
    image: "AS"
  }
]

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every listing is verified and every landlord is background-checked to ensure student safety."
  },
  {
    icon: Heart,
    title: "Student-Centric",
    description: "We understand student needs and budget constraints, making accommodation affordable and accessible."
  },
  {
    icon: Target,
    title: "Transparency",
    description: "No hidden fees, no surprises. What you see is what you get with complete transparency."
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a supportive community where students help students find their perfect home away from home."
  }
]

const stats = [
  { number: "50,000+", label: "Happy Students" },
  { number: "10,000+", label: "Verified Properties" },
  { number: "500+", label: "Partner Cities" },
  { number: "99.8%", label: "Satisfaction Rate" }
]

export default function AboutPage() {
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
              <Link href="/search" className="text-sm font-medium hover:text-primary transition-colors">
                Search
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
            About Rentomatic
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're on a mission to revolutionize student accommodation by making it safe, 
            affordable, and hassle-free for students across India.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center glass-card animate-float" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="pt-6">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Our Story Section */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Rentomatic was born out of personal experience. Our founder, Priya, spent weeks 
                  searching for safe, affordable accommodation during her college years. She faced 
                  countless challenges - fake listings, hidden fees, unsafe neighborhoods, and 
                  unresponsive landlords.
                </p>
                <p>
                  Determined to solve this problem for future students, she partnered with tech 
                  expert Rajesh to create a platform that puts student safety and satisfaction first. 
                  Today, Rentomatic has helped over 50,000 students find their perfect home away from home.
                </p>
                <p>
                  We believe every student deserves a safe, comfortable, and affordable place to live 
                  while pursuing their dreams. That's why we've built the most trusted student 
                  accommodation platform in India.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-8 animate-float">
                <div className="flex items-center space-x-4 mb-4">
                  <Star className="w-8 h-8 text-yellow-500" />
                  <Star className="w-8 h-8 text-yellow-500" />
                  <Star className="w-8 h-8 text-yellow-500" />
                  <Star className="w-8 h-8 text-yellow-500" />
                  <Star className="w-8 h-8 text-yellow-500" />
                </div>
                <blockquote className="text-lg font-medium mb-4">
                  "Rentomatic helped me find the perfect PG in Mumbai within 2 days. 
                  The verification process gave me complete peace of mind."
                </blockquote>
                <cite className="text-sm text-muted-foreground">- Aarav Patel, Engineering Student</cite>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and every decision we make at Rentomatic.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="glass-card animate-scale hover:scale-105 transition-transform duration-300" style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground text-center">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A passionate team of individuals dedicated to making student life better.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="glass-card animate-slide-in text-center" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-lg">{member.image}</span>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12 animate-slide-in">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Home?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of students who have found their ideal accommodation through Rentomatic. 
            Start your search today and experience the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="animate-pulse hover:animate-none">
              <Link href="/search">Start Searching</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
