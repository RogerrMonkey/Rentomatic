import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ReviewsSection } from "@/components/reviews-section"
import { ContactLandlord } from "@/components/contact-landlord"
import { MapPin, Wifi, Car, Utensils, Star, Heart, Share2, Shield, Home, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"

// Mock data - in real app this would come from database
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
  rating: 4.5,
  reviews: 23,
  amenities: ["wifi", "parking", "food", "security", "laundry", "furnished"],
  verified: true,
  college: "IIT Delhi",
  distance: "1.2 km",
  capacity: 2,
  gender: "Any",
  availableFrom: "2024-01-15",
  description:
    "A well-furnished 2BHK apartment perfect for students. Located in the heart of Hauz Khas with easy access to IIT Delhi and other major colleges. The apartment comes with all modern amenities and is in a safe, student-friendly neighborhood.",
  landlord: {
    name: "Rajesh Kumar",
    avatar: "/indian-man-profile.png",
    rating: 4.8,
    properties: 5,
    responseTime: "Usually responds within 2 hours",
    verified: true,
    phone: "+91 9876543210",
  },
  rules: [
    "No smoking inside the apartment",
    "Visitors allowed till 10 PM",
    "Monthly cleaning included",
    "Advance notice required for parties",
  ],
}

// Mock reviews data
const mockReviews = [
  {
    id: "1",
    user: {
      name: "Priya Sharma",
      avatar: "/placeholder.svg",
      stayDuration: "8 months",
    },
    rating: 5,
    title: "Excellent place for students!",
    content:
      "I stayed here during my final year at IIT Delhi. The location is perfect - just a short walk to campus. The landlord is very responsive and the amenities are exactly as described. The WiFi is fast and reliable, which was crucial for my studies.",
    date: "2 weeks ago",
    helpful: 12,
    verified: true,
    pros: ["Great location", "Fast WiFi", "Responsive landlord", "Clean and well-maintained"],
    cons: ["Parking can be tight during peak hours"],
  },
  {
    id: "2",
    user: {
      name: "Amit Singh",
      avatar: "/placeholder.svg",
      stayDuration: "6 months",
    },
    rating: 4,
    title: "Good value for money",
    content:
      "Overall a good experience. The room is spacious and the common areas are well-maintained. The food provided is decent and the security is good. Only minor issue was occasional water pressure problems.",
    date: "1 month ago",
    helpful: 8,
    verified: true,
    pros: ["Spacious rooms", "Good security", "Value for money"],
    cons: ["Occasional water pressure issues", "Limited parking"],
  },
  {
    id: "3",
    user: {
      name: "Neha Patel",
      avatar: "/placeholder.svg",
      stayDuration: "4 months",
    },
    rating: 4,
    title: "Safe and comfortable",
    content:
      "As a female student, safety was my top priority. This place has 24/7 security and the neighborhood feels very safe. The landlord is understanding and helpful. Would recommend to other students.",
    date: "2 months ago",
    helpful: 15,
    verified: true,
    pros: ["Excellent security", "Safe neighborhood", "Understanding landlord"],
    cons: ["Could use better ventilation in summer"],
  },
]

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const property = mockProperty // In real app, fetch by id
  
  // TODO: Use id to fetch actual property data
  console.log(`Loading property with id: ${id}`)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b glass sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="transition-all-smooth hover:scale-105" asChild>
              <Link href="/search">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Search
              </Link>
            </Button>
            <Link href="/" className="transition-all-smooth hover:scale-105">
              <LogoWithText />
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" className="transition-all-smooth hover:scale-105">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="transition-all-smooth hover:scale-105">
              <Heart className="h-4 w-4" />
            </Button>
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="grid grid-cols-2 gap-2 rounded-lg overflow-hidden">
              <div className="col-span-2 md:col-span-1">
                <Image
                  src={property.images[0] || "/placeholder.svg"}
                  alt={property.title}
                  width={600}
                  height={400}
                  className="w-full h-64 md:h-80 object-cover"
                />
              </div>
              <div className="hidden md:grid grid-cols-1 gap-2">
                {property.images.slice(1, 3).map((image, index) => (
                  <Image
                    key={index}
                    src={image || "/placeholder.svg"}
                    alt={`${property.title} ${index + 2}`}
                    width={300}
                    height={190}
                    className="w-full h-[156px] object-cover"
                  />
                ))}
              </div>
            </div>

            {/* Property Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">{property.title}</h1>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.address}
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant="secondary">{property.type}</Badge>
                    {property.verified && (
                      <Badge className="bg-primary">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="font-medium">{property.rating}</span>
                      <span className="text-muted-foreground ml-1">({property.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">₹{property.rent.toLocaleString()}</div>
                  <div className="text-muted-foreground">/month</div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Property Type</span>
                    <span className="font-medium">{property.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Occupancy</span>
                    <span className="font-medium">{property.capacity} People</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Security Deposit</span>
                    <span className="font-medium">₹{property.deposit.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Preferred Gender</span>
                    <span className="font-medium">{property.gender}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Available From</span>
                    <span className="font-medium">{new Date(property.availableFrom).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Distance to {property.college}</span>
                    <span className="font-medium">{property.distance}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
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
                      <span>{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <ReviewsSection
              propertyId={property.id}
              averageRating={property.rating}
              totalReviews={property.reviews}
              reviews={mockReviews}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ContactLandlord landlord={property.landlord} propertyTitle={property.title} propertyId={property.id} />

            {/* House Rules */}
            <Card>
              <CardHeader>
                <CardTitle>House Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {property.rules.map((rule, index) => (
                    <li key={index} className="text-sm flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
