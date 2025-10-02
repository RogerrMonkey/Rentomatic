"use client"

import { PropertyCard } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Grid, List, Map } from "lucide-react"
import { useState } from "react"

interface Property {
  id: string
  title: string
  type: string
  city: string
  area: string
  rent: number
  image: string
  rating: number
  reviews: number
  amenities: string[]
  verified: boolean
  distance?: string
  college?: string
}

interface SearchResultsProps {
  properties: Property[]
  totalCount: number
  loading?: boolean
  viewMode: "grid" | "list" | "map"
  onViewModeChange: (mode: "grid" | "list" | "map") => void
  sortBy: string
  onSortChange: (sort: string) => void
  location?: string
}

export function SearchResults({
  properties,
  totalCount,
  loading = false,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  location = "Delhi",
}: SearchResultsProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const propertiesPerPage = 12

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="flex space-x-4">
                <div className="w-48 h-32 bg-muted rounded-lg" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                  <div className="h-3 bg-muted rounded w-1/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{location}</span>
          <Badge variant="secondary">
            {totalCount} {totalCount === 1 ? "property" : "properties"} found
          </Badge>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Mode Toggle */}
          <div className="flex items-center border rounded-lg p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("grid")}
              className="h-8 w-8 p-0"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("list")}
              className="h-8 w-8 p-0"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "map" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewModeChange("map")}
              className="h-8 w-8 p-0"
            >
              <Map className="h-4 w-4" />
            </Button>
          </div>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Most Relevant</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="distance">Nearest First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* No Results */}
      {properties.length === 0 && !loading && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground mb-4">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No properties found</h3>
              <p>Try adjusting your filters or search criteria to find more options.</p>
            </div>
            <Button variant="outline">Clear All Filters</Button>
          </CardContent>
        </Card>
      )}

      {/* Results Grid/List */}
      {properties.length > 0 && (
        <>
          {viewMode === "grid" && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {viewMode === "list" && (
            <div className="space-y-4">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {viewMode === "map" && (
            <Card>
              <CardContent className="p-8 text-center">
                <Map className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">Map View</h3>
                <p className="text-muted-foreground">Interactive map with property locations will be displayed here.</p>
              </CardContent>
            </Card>
          )}

          {/* Pagination */}
          {totalCount > propertiesPerPage && (
            <div className="flex justify-center space-x-2 pt-6">
              <Button variant="outline" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                Previous
              </Button>

              {Array.from({ length: Math.ceil(totalCount / propertiesPerPage) }).map((_, i) => (
                <Button
                  key={i}
                  variant={currentPage === i + 1 ? "default" : "outline"}
                  onClick={() => setCurrentPage(i + 1)}
                  className="w-10"
                >
                  {i + 1}
                </Button>
              ))}

              <Button
                variant="outline"
                disabled={currentPage === Math.ceil(totalCount / propertiesPerPage)}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
