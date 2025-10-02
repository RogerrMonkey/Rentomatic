"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Star, ThumbsUp, Flag, MessageCircle } from "lucide-react"
import { useState } from "react"

interface Review {
  id: string
  user: {
    name: string
    avatar?: string
    stayDuration: string
  }
  rating: number
  title: string
  content: string
  date: string
  helpful: number
  verified: boolean
  pros: string[]
  cons: string[]
}

interface ReviewsSectionProps {
  propertyId: string
  averageRating: number
  totalReviews: number
  reviews: Review[]
}

export function ReviewsSection({ propertyId, averageRating, totalReviews, reviews }: ReviewsSectionProps) {
  const [showAddReview, setShowAddReview] = useState(false)
  const [newRating, setNewRating] = useState(0)
  const [newReview, setNewReview] = useState("")
  const [newTitle, setNewTitle] = useState("")

  // TODO: Use propertyId for API calls
  console.log(`Reviews for property ${propertyId}`)

  const ratingDistribution = [
    { stars: 5, count: 15, percentage: 65 },
    { stars: 4, count: 5, percentage: 22 },
    { stars: 3, count: 2, percentage: 9 },
    { stars: 2, count: 1, percentage: 4 },
    { stars: 1, count: 0, percentage: 0 },
  ]

  const StarRating = ({ rating, interactive = false, onRatingChange }: {
    rating: number;
    interactive?: boolean;
    onRatingChange?: (rating: number) => void;
  }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={() => interactive && onRatingChange && onRatingChange(star)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Reviews Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Reviews & Ratings</span>
            <Button onClick={() => setShowAddReview(!showAddReview)} size="sm">
              {showAddReview ? "Cancel" : "Write Review"}
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Rating Summary */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{averageRating}</div>
              <StarRating rating={averageRating} />
              <p className="text-sm text-muted-foreground mt-2">Based on {totalReviews} reviews</p>
            </div>
            <div className="space-y-2">
              {ratingDistribution.map((dist) => (
                <div key={dist.stars} className="flex items-center space-x-2">
                  <span className="text-sm w-8">{dist.stars}★</span>
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: `${dist.percentage}%` }} />
                  </div>
                  <span className="text-sm text-muted-foreground w-8">{dist.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add Review Form */}
          {showAddReview && (
            <>
              <Separator />
              <div className="space-y-4">
                <h4 className="font-medium">Write Your Review</h4>
                <div className="space-y-2">
                  <Label>Overall Rating</Label>
                  <StarRating rating={newRating} interactive onRatingChange={setNewRating} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="review-title">Review Title</Label>
                  <input
                    id="review-title"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Summarize your experience"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="review-content">Your Review</Label>
                  <Textarea
                    id="review-content"
                    placeholder="Share details about your stay, what you liked, and what could be improved..."
                    rows={4}
                    value={newReview}
                    onChange={(e) => setNewReview(e.target.value)}
                  />
                </div>
                <div className="flex space-x-2">
                  <Button size="sm">Submit Review</Button>
                  <Button variant="outline" size="sm" onClick={() => setShowAddReview(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar>
                  <AvatarImage src={review.user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{review.user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{review.user.name}</span>
                        {review.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verified Stay
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">Stayed for {review.user.stayDuration}</p>
                    </div>
                    <div className="text-right">
                      <StarRating rating={review.rating} />
                      <p className="text-sm text-muted-foreground mt-1">{review.date}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">{review.title}</h4>
                    <p className="text-sm leading-relaxed">{review.content}</p>
                  </div>

                  {(review.pros.length > 0 || review.cons.length > 0) && (
                    <div className="grid md:grid-cols-2 gap-4">
                      {review.pros.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-green-600 mb-2">Pros</h5>
                          <ul className="text-sm space-y-1">
                            {review.pros.map((pro, index) => (
                              <li key={index} className="flex items-start">
                                <span className="text-green-500 mr-2">+</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {review.cons.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-red-600 mb-2">Cons</h5>
                          <ul className="text-sm space-y-1">
                            {review.cons.map((con, index) => (
                              <li key={index} className="flex items-start">
                                <span className="text-red-500 mr-2">-</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        Helpful ({review.helpful})
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                    </div>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <Flag className="h-4 w-4 mr-1" />
                      Report
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Reviews */}
      {reviews.length < totalReviews && (
        <div className="text-center">
          <Button variant="outline">Load More Reviews</Button>
        </div>
      )}
    </div>
  )
}
