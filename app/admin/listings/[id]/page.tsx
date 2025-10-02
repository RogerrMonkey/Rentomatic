import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, CheckCircle, XCircle, MapPin, Wifi, Car, Utensils, Shield, Home, AlertTriangle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"

// Mock property data for review
const mockProperty = {
  id: "1",
  title: "Cozy 2BHK near IIT Delhi",
  type: "Shared Flat",
  city: "Delhi",
  area: "Hauz Khas",
  address: "123 Hauz Khas Village, New Delhi - 110016",
  rent: 15000,
  deposit: 30000,
  images: [
    "/modern-apartment-living-room.png",
    "/bedroom-with-study-desk.jpg",
    "/kitchen-dining-area.jpg",
    "/bathroom-modern-tiles.jpg",
  ],
  amenities: ["wifi", "parking", "food", "security", "laundry", "furnished"],
  capacity: 2,
  gender: "Any",
  availableFrom: "2024-01-15",
  description:
    "A well-furnished 2BHK apartment perfect for students. Located in the heart of Hauz Khas with easy access to IIT Delhi and other major colleges. The apartment comes with all modern amenities and is in a safe, student-friendly neighborhood.",
  landlord: {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@gmail.com",
    phone: "+91 9876543210",
    properties: 3,
    joinedDate: "2023-08-15",
    verified: true,
  },
  submittedAt: "2024-01-10T14:30:00Z",
  status: "pending",
  college: "IIT Delhi",
  distance: "1.2 km",
}

export default async function AdminListingReview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const property = mockProperty // In real app, fetch by id
  
  // TODO: Use id to fetch actual property data
  console.log(`Loading property with id: ${id}`)

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="glass-card border-b border-white/20 dark:border-gray-700/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild className="hover:scale-105 transition-transform">
              <Link href="/admin">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Admin
              </Link>
            </Button>
            <Link href="/">
              <LogoWithText />
            </Link>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              Property Review
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6 animate-slide-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2 bg-gradient-to-r from-emerald-600 to-blue-600 dark:from-emerald-400 dark:to-blue-400 bg-clip-text text-transparent">
                Review Property Listing
              </h1>
              <p className="text-muted-foreground">
                Submitted {new Date(property.submittedAt).toLocaleDateString()} by {property.landlord.name}
              </p>
            </div>
            <Badge
              variant={
                property.status === "pending" ? "secondary" : property.status === "approved" ? "default" : "destructive"
              }
              className="animate-float"
            >
              {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Images */}
            <Card>
              <CardHeader>
                <CardTitle>Property Images</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {property.images.map((image, index) => (
                    <div key={index} className="relative">
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${property.title} ${index + 1}`}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      {index === 0 && <Badge className="absolute top-2 left-2 bg-primary">Cover Photo</Badge>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>Property Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">{property.title}</h3>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.address}
                  </div>
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge variant="secondary">{property.type}</Badge>
                    <span className="text-sm text-muted-foreground">
                      Near {property.college} ({property.distance})
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                <Separator />

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Rent</span>
                      <span className="font-medium">₹{property.rent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Security Deposit</span>
                      <span className="font-medium">₹{property.deposit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Max Occupancy</span>
                      <span className="font-medium">{property.capacity} People</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Property Type</span>
                      <span className="font-medium">{property.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Preferred Gender</span>
                      <span className="font-medium">{property.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Available From</span>
                      <span className="font-medium">{new Date(property.availableFrom).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3">Amenities</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {[
                      { key: "wifi", label: "WiFi", icon: Wifi },
                      { key: "parking", label: "Parking", icon: Car },
                      { key: "food", label: "Food Included", icon: Utensils },
                      { key: "security", label: "24/7 Security", icon: Shield },
                      { key: "laundry", label: "Laundry", icon: Home },
                      { key: "furnished", label: "Furnished", icon: Home },
                    ].map((amenity) => (
                      <div key={amenity.key} className="flex items-center">
                        <amenity.icon className="h-4 w-4 mr-3 text-primary" />
                        <span
                          className={
                            property.amenities.includes(amenity.key) ? "" : "line-through text-muted-foreground"
                          }
                        >
                          {amenity.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Landlord Information */}
            <Card>
              <CardHeader>
                <CardTitle>Landlord Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{property.landlord.name}</span>
                    {property.landlord.verified && (
                      <Badge variant="secondary" className="text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{property.landlord.email}</p>
                  <p className="text-sm text-muted-foreground">{property.landlord.phone}</p>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Properties Listed</span>
                    <span>{property.landlord.properties}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Member Since</span>
                    <span>{new Date(property.landlord.joinedDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  View Landlord Profile
                </Button>
              </CardContent>
            </Card>

            {/* Review Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Review Actions</CardTitle>
                <CardDescription>Approve or reject this property listing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="review-notes">Review Notes (Optional)</Label>
                  <Textarea id="review-notes" placeholder="Add any notes about your decision..." rows={3} />
                </div>

                <div className="space-y-2">
                  <Button className="w-full" size="sm">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve Listing
                  </Button>
                  <Button variant="outline" className="w-full text-red-600 hover:text-red-700 bg-transparent" size="sm">
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject Listing
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" size="sm">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Request Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Verification Checklist */}
            <Card>
              <CardHeader>
                <CardTitle>Verification Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { item: "Property photos are clear and accurate", checked: true },
                    { item: "Address and location details are complete", checked: true },
                    { item: "Rent and deposit amounts are reasonable", checked: true },
                    { item: "Contact information is valid", checked: false },
                    { item: "Property description is detailed", checked: true },
                    { item: "Amenities list matches photos", checked: false },
                  ].map((check, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                          check.checked ? "bg-primary border-primary" : "border-muted-foreground"
                        }`}
                      >
                        {check.checked && <CheckCircle className="h-3 w-3 text-primary-foreground" />}
                      </div>
                      <span className={`text-sm ${check.checked ? "" : "text-muted-foreground"}`}>{check.item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
