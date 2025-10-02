import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Home, AlertTriangle, TrendingUp, MapPin, CheckCircle, XCircle, Clock, Eye } from "lucide-react"
import Link from "next/link"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import ProtectedAdminRoute from "@/components/protected-admin-route"

// Mock analytics data
const analyticsData = {
  totalUsers: 1247,
  totalListings: 342,
  pendingListings: 23,
  totalReports: 8,
  monthlyGrowth: 12.5,
  topCities: [
    { name: "Delhi", count: 89, percentage: 26 },
    { name: "Mumbai", count: 67, percentage: 20 },
    { name: "Bangalore", count: 54, percentage: 16 },
    { name: "Pune", count: 43, percentage: 13 },
    { name: "Hyderabad", count: 32, percentage: 9 },
  ],
  recentActivity: [
    { type: "listing", action: "New listing submitted", time: "2 hours ago", user: "Rajesh Kumar" },
    { type: "report", action: "Property reported as fake", time: "4 hours ago", user: "Priya Sharma" },
    { type: "user", action: "New student registered", time: "6 hours ago", user: "Amit Singh" },
    { type: "listing", action: "Listing approved", time: "8 hours ago", user: "Admin" },
  ],
}

export default function AdminDashboard() {
  return (
    <ProtectedAdminRoute>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="glass-card border-b border-white/20 dark:border-gray-700/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <LogoWithText />
            </Link>
            <Badge variant="secondary" className="animate-slide-in bg-primary/10 text-primary border-primary/20">
              Admin Panel
            </Badge>
          </div>
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button variant="outline" asChild className="hover:scale-105 transition-transform">
              <Link href="/">Back to Site</Link>
            </Button>
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6 animate-slide-in">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-emerald-600 to-blue-600 dark:from-emerald-400 dark:to-blue-400 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">Manage users, properties, and monitor platform activity</p>
        </div>

        {/* Analytics Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card hover:scale-105 transition-all duration-300 border-emerald-200/20 dark:border-emerald-700/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{analyticsData.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+{analyticsData.monthlyGrowth}% from last month</p>
            </CardContent>
          </Card>

          <Card className="glass-card hover:scale-105 transition-all duration-300 border-blue-200/20 dark:border-blue-700/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Listings</CardTitle>
              <Home className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{analyticsData.totalListings}</div>
              <p className="text-xs text-muted-foreground">{analyticsData.pendingListings} pending approval</p>
            </CardContent>
          </Card>

          <Card className="glass-card hover:scale-105 transition-all duration-300 border-amber-200/20 dark:border-amber-700/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">{analyticsData.pendingListings}</div>
              <p className="text-xs text-muted-foreground">Requires immediate attention</p>
            </CardContent>
          </Card>

          <Card className="glass-card hover:scale-105 transition-all duration-300 border-red-200/20 dark:border-red-700/30">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Reports</CardTitle>
              <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-700 dark:text-red-300">{analyticsData.totalReports}</div>
              <p className="text-xs text-muted-foreground">Fraud & spam reports</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="listings">Property Management</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Top Cities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    Top Cities by Listings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analyticsData.topCities.map((city, index) => (
                    <div key={city.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium">
                          {index + 1}
                        </div>
                        <span className="font-medium">{city.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">{city.count} listings</span>
                        <Badge variant="secondary">{city.percentage}%</Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analyticsData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">
                          by {activity.user} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Property Management Tab */}
          <TabsContent value="listings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Property Approvals</CardTitle>
                <CardDescription>Review and approve new property listings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "1",
                      title: "Cozy 2BHK near IIT Delhi",
                      landlord: "Rajesh Kumar",
                      location: "Hauz Khas, Delhi",
                      rent: 15000,
                      submitted: "2 hours ago",
                      status: "pending",
                    },
                    {
                      id: "2",
                      title: "Student PG with All Meals",
                      landlord: "Sunita Devi",
                      location: "Lajpat Nagar, Delhi",
                      rent: 8500,
                      submitted: "5 hours ago",
                      status: "pending",
                    },
                    {
                      id: "3",
                      title: "Furnished Studio Apartment",
                      landlord: "Amit Sharma",
                      location: "Malviya Nagar, Delhi",
                      rent: 12000,
                      submitted: "1 day ago",
                      status: "pending",
                    },
                  ].map((listing) => (
                    <div key={listing.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium">{listing.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          by {listing.landlord} • {listing.location}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">₹{listing.rent.toLocaleString()}/month</span> • Submitted{" "}
                          {listing.submitted}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" asChild>
                          <Link href={`/admin/listings/${listing.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            Review
                          </Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-green-600 hover:text-green-700 bg-transparent"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* User Management Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent User Registrations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Priya Sharma",
                        email: "priya@university.edu",
                        type: "Student",
                        joined: "2 hours ago",
                        verified: true,
                      },
                      {
                        name: "Amit Singh",
                        email: "amit.singh@gmail.com",
                        type: "Student",
                        joined: "6 hours ago",
                        verified: false,
                      },
                      {
                        name: "Rajesh Kumar",
                        email: "rajesh.property@gmail.com",
                        type: "Landlord",
                        joined: "1 day ago",
                        verified: true,
                      },
                    ].map((user, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{user.name}</span>
                            <Badge variant={user.type === "Student" ? "secondary" : "outline"}>{user.type}</Badge>
                            {user.verified && <CheckCircle className="h-4 w-4 text-green-500" />}
                          </div>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">Joined {user.joined}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View Profile
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Students</span>
                    <span className="font-medium">1,089</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Landlords</span>
                    <span className="font-medium">158</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Verified Users</span>
                    <span className="font-medium">1,156 (92.7%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Active This Month</span>
                    <span className="font-medium">892 (71.5%)</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Reports</CardTitle>
                <CardDescription>Review and resolve user reports about properties or users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "1",
                      type: "Fake Listing",
                      property: "Luxury PG near DU",
                      reporter: "Anita Gupta",
                      reason: "Property doesn't exist at given address",
                      severity: "high",
                      submitted: "3 hours ago",
                    },
                    {
                      id: "2",
                      type: "Misleading Photos",
                      property: "Cozy Studio in Karol Bagh",
                      reporter: "Rohit Verma",
                      reason: "Photos don't match actual property condition",
                      severity: "medium",
                      submitted: "1 day ago",
                    },
                    {
                      id: "3",
                      type: "Spam Contact",
                      property: "Budget Room near Metro",
                      reporter: "Neha Patel",
                      reason: "Landlord asking for advance payment without viewing",
                      severity: "high",
                      submitted: "2 days ago",
                    },
                  ].map((report) => (
                    <div key={report.id} className="flex items-start justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant={report.severity === "high" ? "destructive" : "secondary"} className="text-xs">
                            {report.type}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {report.severity} priority
                          </Badge>
                        </div>
                        <h4 className="font-medium">{report.property}</h4>
                        <p className="text-sm text-muted-foreground mb-1">Reported by {report.reporter}</p>
                        <p className="text-sm">{report.reason}</p>
                        <p className="text-xs text-muted-foreground mt-1">Submitted {report.submitted}</p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Button size="sm" variant="outline">
                          Investigate
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 bg-transparent">
                          Take Action
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    </ProtectedAdminRoute>
  )
}
