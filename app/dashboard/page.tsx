import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Home, Star, Calendar, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function UserDashboard() {
  const user = await currentUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="transition-all-smooth hover:scale-105">
            <LogoWithText />
          </Link>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button variant="outline" className="transition-all-smooth hover:scale-105" asChild>
              <Link href="/search">Browse Properties</Link>
            </Button>
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2 animate-slide-in-up">
            Welcome back, {user.firstName || 'Student'}!
          </h1>
          <p className="text-muted-foreground animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Manage your accommodation search and bookings
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 glass animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <TabsTrigger value="overview" className="transition-all-smooth">Overview</TabsTrigger>
            <TabsTrigger value="saved" className="transition-all-smooth">Saved Properties</TabsTrigger>
            <TabsTrigger value="messages" className="transition-all-smooth">Messages</TabsTrigger>
            <TabsTrigger value="profile" className="transition-all-smooth">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="transition-all-smooth hover:scale-105 shadow-soft hover:shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Saved Properties</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">3 new this week</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Messages</CardTitle>
                  <MessageCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-xs text-muted-foreground">2 unread</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Applications</CardTitle>
                  <Home className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">1 pending response</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: "Saved property", property: "Cozy 2BHK near IIT Delhi", time: "2 hours ago" },
                    { action: "Received message", property: "Student PG in Lajpat Nagar", time: "5 hours ago" },
                    { action: "Left review", property: "Furnished Studio Apartment", time: "1 day ago" },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.action}</span> for {activity.property}
                        </p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saved" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Saved Properties</CardTitle>
                <CardDescription>Properties you&apos;ve bookmarked for later</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: "Cozy 2BHK near IIT Delhi",
                      location: "Hauz Khas, Delhi",
                      rent: 15000,
                      rating: 4.5,
                      saved: "2 days ago",
                    },
                    {
                      title: "Student PG with All Meals",
                      location: "Lajpat Nagar, Delhi",
                      rent: 8500,
                      rating: 4.2,
                      saved: "1 week ago",
                    },
                  ].map((property, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{property.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {property.location}
                          </span>
                          <span className="flex items-center">
                            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                            {property.rating}
                          </span>
                        </div>
                        <p className="text-sm">
                          <span className="font-medium">₹{property.rent.toLocaleString()}/month</span> • Saved{" "}
                          {property.saved}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                        <Button size="sm" variant="outline">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Messages</CardTitle>
                <CardDescription>Conversations with landlords</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      landlord: "Rajesh Kumar",
                      property: "Cozy 2BHK near IIT Delhi",
                      lastMessage: "The property is available from next month. Would you like to schedule a viewing?",
                      time: "2 hours ago",
                      unread: true,
                    },
                    {
                      landlord: "Sunita Devi",
                      property: "Student PG in Lajpat Nagar",
                      lastMessage: "Thank you for your interest. The monthly rent includes all meals.",
                      time: "1 day ago",
                      unread: false,
                    },
                  ].map((message, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <Avatar>
                        <AvatarFallback>{message.landlord.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{message.landlord}</span>
                          <span className="text-xs text-muted-foreground">{message.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{message.property}</p>
                        <p className="text-sm">{message.lastMessage}</p>
                        {message.unread && (
                          <Badge variant="secondary" className="mt-2 text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Manage your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="text-lg">PS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-medium">Priya Sharma</h3>
                    <p className="text-muted-foreground">Student at IIT Delhi</p>
                    <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                      Edit Profile
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">priya.sharma@iitd.ac.in</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">+91 9876543210</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Home className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">Looking for: PG/Shared Flat</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="text-sm">Move-in: January 2024</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
