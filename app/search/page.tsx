"use client"

import { AdvancedFilters } from "@/components/advanced-filters"
import { SearchResults } from "@/components/search-results"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Filter, Sparkles } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { LogoWithText } from "@/components/logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserProfile } from "@/components/user-profile"

// Mock data for properties
const mockProperties = [
  {
    id: "1",
    title: "Cozy 2BHK near IIT Delhi",
    type: "Shared Flat",
    city: "Delhi",
    area: "Hauz Khas",
    rent: 15000,
    image: "/modern-apartment-exterior.png",
    rating: 4.5,
    reviews: 23,
    amenities: ["wifi", "parking", "food"],
    verified: true,
    college: "IIT Delhi",
    distance: "1.2 km",
  },
  {
    id: "2",
    title: "Single Room in Student PG",
    type: "PG",
    city: "Delhi",
    area: "Lajpat Nagar",
    rent: 8000,
    image: "/student-pg-room.jpg",
    rating: 4.2,
    reviews: 15,
    amenities: ["wifi", "food"],
    verified: true,
    college: "Delhi University",
    distance: "800m",
  },
  {
    id: "3",
    title: "Furnished Studio Apartment",
    type: "Studio",
    city: "Delhi",
    area: "Malviya Nagar",
    rent: 12000,
    image: "/studio-apartment-interior.png",
    rating: 4.7,
    reviews: 31,
    amenities: ["wifi", "parking"],
    verified: false,
    college: "JNU",
    distance: "2.1 km",
  },
  {
    id: "4",
    title: "Spacious PG with All Meals",
    type: "PG",
    city: "Delhi",
    area: "Karol Bagh",
    rent: 9500,
    image: "/student-pg-room.jpg",
    rating: 4.3,
    reviews: 18,
    amenities: ["wifi", "food", "laundry"],
    verified: true,
    college: "Delhi University",
    distance: "1.5 km",
  },
  {
    id: "5",
    title: "Modern 1BHK for Students",
    type: "1BHK",
    city: "Delhi",
    area: "Rajouri Garden",
    rent: 18000,
    image: "/modern-apartment-exterior.png",
    rating: 4.6,
    reviews: 27,
    amenities: ["wifi", "parking", "furnished", "ac"],
    verified: true,
    college: "DU North Campus",
    distance: "2.8 km",
  },
]

interface FilterState {
  city: string
  area: string
  propertyType: string[]
  priceRange: [number, number]
  amenities: string[]
  gender: string
  occupancy: string
  verified: boolean
  college: string
  distance: number
  availableFrom: string
}

const initialFilters: FilterState = {
  city: "",
  area: "",
  propertyType: [],
  priceRange: [0, 50000],
  amenities: [],
  gender: "",
  occupancy: "",
  verified: false,
  college: "",
  distance: 10,
  availableFrom: "",
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<FilterState>(initialFilters)
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid")
  const [sortBy, setSortBy] = useState("relevance")
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Filter properties based on current filters
  const filteredProperties = mockProperties.filter((property) => {
    // Search query filter
    if (
      searchQuery &&
      !property.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !property.area.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !property.college.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false
    }

    // City filter
    if (filters.city && property.city.toLowerCase() !== filters.city.toLowerCase()) {
      return false
    }

    // Area filter
    if (filters.area && !property.area.toLowerCase().includes(filters.area.toLowerCase())) {
      return false
    }

    // Property type filter
    if (
      filters.propertyType.length > 0 &&
      !filters.propertyType.includes(property.type.toLowerCase().replace(" ", "-"))
    ) {
      return false
    }

    // Price range filter
    if (property.rent < filters.priceRange[0] || property.rent > filters.priceRange[1]) {
      return false
    }

    // Amenities filter
    if (filters.amenities.length > 0 && !filters.amenities.every((amenity) => property.amenities.includes(amenity))) {
      return false
    }

    // Verified filter
    if (filters.verified && !property.verified) {
      return false
    }

    // College filter
    if (filters.college && !property.college.toLowerCase().includes(filters.college.toLowerCase())) {
      return false
    }

    return true
  })

  const handleSearch = () => {
    // In a real app, this would trigger an API call
    console.log("Searching with:", { searchQuery, filters })
  }

  const clearFilters = () => {
    setFilters(initialFilters)
    setSearchQuery("")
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
            <UserProfile />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Search Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <h1 className="text-2xl font-bold animate-slide-in-up">Find Your Perfect Accommodation</h1>
            <Sparkles className="h-6 w-6 text-primary animate-pulse" />
          </div>

          {/* Enhanced Search Bar */}
          <Card className="shadow-soft animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by city, area, college, or property name..."
                    className="pl-10 transition-all-smooth focus:shadow-soft"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  />
                </div>
                <Button onClick={handleSearch} className="md:w-auto">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="md:hidden"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showMobileFilters ? "block" : "hidden lg:block"}`}>
            <AdvancedFilters filters={filters} onFiltersChange={setFilters} onClearFilters={clearFilters} />
          </div>

          {/* Results */}
          <div className="flex-1">
            <SearchResults
              properties={filteredProperties}
              totalCount={filteredProperties.length}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortBy={sortBy}
              onSortChange={setSortBy}
              location="Delhi"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
