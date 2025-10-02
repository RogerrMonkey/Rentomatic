"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { X, MapPin, Users, Home, Calendar } from "lucide-react"
import { useState } from "react"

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

interface AdvancedFiltersProps {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onClearFilters: () => void
}

export function AdvancedFilters({ filters, onFiltersChange, onClearFilters }: AdvancedFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const updateFilter = (key: keyof FilterState, value: FilterState[keyof FilterState]) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const togglePropertyType = (type: string) => {
    const updated = filters.propertyType.includes(type)
      ? filters.propertyType.filter((t) => t !== type)
      : [...filters.propertyType, type]
    updateFilter("propertyType", updated)
  }

  const toggleAmenity = (amenity: string) => {
    const updated = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity]
    updateFilter("amenities", updated)
  }

  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === "priceRange") return value[0] > 0 || value[1] < 50000
    if (Array.isArray(value)) return value.length > 0
    return value && value !== ""
  }).length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)} className="text-primary">
              {isExpanded ? "Less" : "More"} Filters
            </Button>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={onClearFilters}>
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Location Filters */}
        <div className="space-y-3">
          <Label className="flex items-center text-sm font-medium">
            <MapPin className="h-4 w-4 mr-2" />
            Location
          </Label>
          <div className="grid grid-cols-2 gap-3">
            <Select value={filters.city} onValueChange={(value) => updateFilter("city", value)}>
              <SelectTrigger>
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="bangalore">Bangalore</SelectItem>
                <SelectItem value="pune">Pune</SelectItem>
                <SelectItem value="hyderabad">Hyderabad</SelectItem>
                <SelectItem value="chennai">Chennai</SelectItem>
              </SelectContent>
            </Select>
            <Input
              placeholder="Area/Locality"
              value={filters.area}
              onChange={(e) => updateFilter("area", e.target.value)}
            />
          </div>
          <Input
            placeholder="Near college/university"
            value={filters.college}
            onChange={(e) => updateFilter("college", e.target.value)}
          />
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">
            Budget Range: ₹{filters.priceRange[0].toLocaleString()} - ₹{filters.priceRange[1].toLocaleString()}
          </Label>
          <Slider
            value={filters.priceRange}
            onValueChange={(value) => updateFilter("priceRange", value as [number, number])}
            max={50000}
            min={0}
            step={1000}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>₹0</span>
            <span>₹50,000+</span>
          </div>
        </div>

        <Separator />

        {/* Property Types */}
        <div className="space-y-3">
          <Label className="flex items-center text-sm font-medium">
            <Home className="h-4 w-4 mr-2" />
            Property Type
          </Label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: "pg", label: "PG" },
              { value: "shared-flat", label: "Shared Flat" },
              { value: "single-room", label: "Single Room" },
              { value: "studio", label: "Studio" },
              { value: "1bhk", label: "1 BHK" },
              { value: "2bhk", label: "2+ BHK" },
            ].map((type) => (
              <div key={type.value} className="flex items-center space-x-2">
                <Checkbox
                  id={type.value}
                  checked={filters.propertyType.includes(type.value)}
                  onCheckedChange={() => togglePropertyType(type.value)}
                />
                <Label htmlFor={type.value} className="text-sm cursor-pointer">
                  {type.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Basic Amenities */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Essential Amenities</Label>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: "wifi", label: "WiFi" },
              { value: "food", label: "Food Included" },
              { value: "parking", label: "Parking" },
              { value: "security", label: "24/7 Security" },
            ].map((amenity) => (
              <div key={amenity.value} className="flex items-center space-x-2">
                <Checkbox
                  id={amenity.value}
                  checked={filters.amenities.includes(amenity.value)}
                  onCheckedChange={() => toggleAmenity(amenity.value)}
                />
                <Label htmlFor={amenity.value} className="text-sm cursor-pointer">
                  {amenity.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Filter */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="verified"
            checked={filters.verified}
            onCheckedChange={(checked) => updateFilter("verified", checked)}
          />
          <Label htmlFor="verified" className="text-sm cursor-pointer">
            Show verified properties only
          </Label>
        </div>

        {/* Expanded Filters */}
        {isExpanded && (
          <>
            <Separator />

            {/* Gender Preference */}
            <div className="space-y-3">
              <Label className="flex items-center text-sm font-medium">
                <Users className="h-4 w-4 mr-2" />
                Gender Preference
              </Label>
              <Select value={filters.gender} onValueChange={(value) => updateFilter("gender", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="male">Male Only</SelectItem>
                  <SelectItem value="female">Female Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Occupancy */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Max Occupancy</Label>
              <Select value={filters.occupancy} onValueChange={(value) => updateFilter("occupancy", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  <SelectItem value="1">1 Person</SelectItem>
                  <SelectItem value="2">2 People</SelectItem>
                  <SelectItem value="3">3 People</SelectItem>
                  <SelectItem value="4">4+ People</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Additional Amenities */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Additional Amenities</Label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { value: "laundry", label: "Laundry Service" },
                  { value: "furnished", label: "Furnished" },
                  { value: "ac", label: "Air Conditioning" },
                  { value: "gym", label: "Gym/Fitness" },
                  { value: "study", label: "Study Room" },
                  { value: "cleaning", label: "Housekeeping" },
                ].map((amenity) => (
                  <div key={amenity.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`extra-${amenity.value}`}
                      checked={filters.amenities.includes(amenity.value)}
                      onCheckedChange={() => toggleAmenity(amenity.value)}
                    />
                    <Label htmlFor={`extra-${amenity.value}`} className="text-sm cursor-pointer">
                      {amenity.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Distance Filter */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Max Distance from College: {filters.distance}km</Label>
              <Slider
                value={[filters.distance]}
                onValueChange={(value) => updateFilter("distance", value[0])}
                max={10}
                min={0}
                step={0.5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0km</span>
                <span>10km+</span>
              </div>
            </div>

            {/* Available From */}
            <div className="space-y-3">
              <Label className="flex items-center text-sm font-medium">
                <Calendar className="h-4 w-4 mr-2" />
                Available From
              </Label>
              <Input
                type="date"
                value={filters.availableFrom}
                onChange={(e) => updateFilter("availableFrom", e.target.value)}
              />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
