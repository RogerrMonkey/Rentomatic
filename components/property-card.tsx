"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Wifi, Car, Utensils, Star, Heart, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

interface PropertyCardProps {
  property: {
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
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const amenityIcons = {
    wifi: Wifi,
    parking: Car,
    food: Utensils,
  }

  return (
    <Card className="group overflow-hidden transition-all-smooth hover:scale-[1.02] hover:shadow-elegant animate-slide-in-up">
      <div className="relative overflow-hidden">
        <div className={`transition-all duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <Image
            src={property.image || "/placeholder.svg"}
            alt={property.title}
            width={400}
            height={240}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
            onLoad={() => setImageLoaded(true)}
          />
        </div>
        {!imageLoaded && (
          <div className="absolute inset-0 bg-muted animate-shimmer"></div>
        )}
        
        <Button 
          size="sm" 
          variant="secondary" 
          className={`absolute top-3 right-3 h-9 w-9 p-0 glass transition-all-smooth hover:scale-110 ${isLiked ? 'text-red-500' : ''}`}
          onClick={(e) => {
            e.preventDefault()
            setIsLiked(!isLiked)
          }}
        >
          <Heart className={`h-4 w-4 transition-all ${isLiked ? 'fill-current' : ''}`} />
        </Button>
        
        {property.verified && (
          <Badge className="absolute top-3 left-3 gradient-primary animate-pulse">
            <Shield className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        )}
        
        {property.distance && (
          <Badge variant="secondary" className="absolute bottom-3 left-3 glass">
            <MapPin className="h-3 w-3 mr-1" />
            {property.distance}
          </Badge>
        )}
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              {property.area}, {property.city}
            </div>
            {property.college && (
              <p className="text-sm text-muted-foreground mt-1">
                Near {property.college}
                {property.distance && ` • ${property.distance}`}
              </p>
            )}
          </div>
          <div className="text-right">
            <div className="text-xl font-bold">₹{property.rent.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">/month</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary">{property.type}</Badge>
          <div className="flex items-center">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
            <span className="text-sm font-medium">{property.rating}</span>
            <span className="text-sm text-muted-foreground ml-1">({property.reviews})</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 mb-4">
          {property.amenities.slice(0, 3).map((amenity) => {
            const Icon = amenityIcons[amenity as keyof typeof amenityIcons]
            return Icon ? (
              <div key={amenity} className="flex items-center text-muted-foreground">
                <Icon className="h-4 w-4" />
              </div>
            ) : null
          })}
          {property.amenities.length > 3 && (
            <span className="text-sm text-muted-foreground">+{property.amenities.length - 3} more</span>
          )}
        </div>

        <div className="flex space-x-2">
          <Button asChild className="flex-1">
            <Link href={`/property/${property.id}`}>View Details</Link>
          </Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
