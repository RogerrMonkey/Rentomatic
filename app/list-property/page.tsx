import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, MapPin, Home, Users, Wifi, Car, Utensils, Shield } from "lucide-react"
import Link from "next/link"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function ListPropertyPage() {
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
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 animate-slide-in-up">List Your Property</h1>
          <p className="text-muted-foreground animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            Help students find their perfect accommodation by listing your property on RentoMatic.
          </p>
        </div>

        <Card className="shadow-elegant animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
          <CardHeader>
            <CardTitle>Property Details</CardTitle>
            <CardDescription>Provide accurate information to help students make informed decisions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Home className="mr-2 h-5 w-5 text-primary" />
                Basic Information
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Property Title</Label>
                  <Input id="title" placeholder="e.g., Cozy 2BHK near IIT Delhi" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="propertyType">Property Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pg">Paying Guest (PG)</SelectItem>
                      <SelectItem value="shared-flat">Shared Flat</SelectItem>
                      <SelectItem value="single-room">Single Room</SelectItem>
                      <SelectItem value="studio">Studio Apartment</SelectItem>
                      <SelectItem value="1bhk">1 BHK</SelectItem>
                      <SelectItem value="2bhk">2 BHK</SelectItem>
                      <SelectItem value="3bhk">3+ BHK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your property, nearby amenities, and what makes it special for students..."
                  rows={4}
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <MapPin className="mr-2 h-5 w-5" />
                Location
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delhi">Delhi</SelectItem>
                      <SelectItem value="mumbai">Mumbai</SelectItem>
                      <SelectItem value="bangalore">Bangalore</SelectItem>
                      <SelectItem value="pune">Pune</SelectItem>
                      <SelectItem value="hyderabad">Hyderabad</SelectItem>
                      <SelectItem value="chennai">Chennai</SelectItem>
                      <SelectItem value="kolkata">Kolkata</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="area">Area/Locality</Label>
                  <Input id="area" placeholder="e.g., Hauz Khas, Koramangala" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Full Address</Label>
                <Textarea id="address" placeholder="Enter complete address..." rows={2} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nearbyCollege">Nearby College/University</Label>
                <Input id="nearbyCollege" placeholder="e.g., IIT Delhi, Delhi University" />
              </div>
            </div>

            {/* Pricing & Availability */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Pricing & Availability
              </h3>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rent">Monthly Rent (₹)</Label>
                  <Input id="rent" type="number" placeholder="15000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deposit">Security Deposit (₹)</Label>
                  <Input id="deposit" type="number" placeholder="30000" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">Max Occupancy</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Person</SelectItem>
                      <SelectItem value="2">2 People</SelectItem>
                      <SelectItem value="3">3 People</SelectItem>
                      <SelectItem value="4">4+ People</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="availableFrom">Available From</Label>
                  <Input id="availableFrom" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Preferred Gender</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="male">Male Only</SelectItem>
                      <SelectItem value="female">Female Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Amenities</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { id: "wifi", label: "WiFi", icon: Wifi },
                  { id: "parking", label: "Parking", icon: Car },
                  { id: "food", label: "Food Included", icon: Utensils },
                  { id: "security", label: "24/7 Security", icon: Shield },
                  { id: "laundry", label: "Laundry", icon: Home },
                  { id: "ac", label: "Air Conditioning", icon: Home },
                  { id: "furnished", label: "Furnished", icon: Home },
                  { id: "gym", label: "Gym/Fitness", icon: Users },
                  { id: "study", label: "Study Room", icon: Home },
                ].map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox id={amenity.id} />
                    <Label htmlFor={amenity.id} className="flex items-center cursor-pointer">
                      <amenity.icon className="mr-2 h-4 w-4" />
                      {amenity.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Photos */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Photos</h3>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-2">Upload photos of your property</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Add at least 3 photos. First photo will be the cover image.
                </p>
                <Button variant="outline">Choose Files</Button>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end space-x-4 pt-6">
              <Button variant="outline" asChild>
                <Link href="/dashboard">Cancel</Link>
              </Button>
              <Button>Submit for Review</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
