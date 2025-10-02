"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Phone, MessageCircle, Calendar, Clock, Star, Shield } from "lucide-react"
import { useState } from "react"

interface Landlord {
  name: string
  avatar?: string
  rating: number
  properties: number
  responseTime: string
  verified: boolean
  phone?: string
}

interface ContactLandlordProps {
  landlord: Landlord
  propertyTitle: string
  propertyId: string
}

export function ContactLandlord({ landlord, propertyTitle, propertyId }: ContactLandlordProps) {
  const [contactMethod, setContactMethod] = useState<"message" | "call" | "schedule">("message")
  const [message, setMessage] = useState("")
  const [inquiryType, setInquiryType] = useState("")
  const [moveInDate, setMoveInDate] = useState("")
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  const handleSendMessage = () => {
    // In real app, this would send the message
    console.log(`Sending message for property ${propertyId}:`, message)
    console.log("Sending message:", { message, inquiryType, moveInDate })
  }

  const handleCallNow = () => {
    // In real app, this would initiate a call or show phone number
    console.log("Initiating call to landlord")
  }

  const handleScheduleViewing = () => {
    // In real app, this would open a scheduling interface
    console.log("Scheduling property viewing")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Landlord</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Landlord Info */}
        <div className="flex items-center space-x-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={landlord.avatar || "/placeholder.svg"} />
            <AvatarFallback>{landlord.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="font-medium">{landlord.name}</span>
              {landlord.verified && (
                <Badge variant="secondary" className="text-xs">
                  <Shield className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                {landlord.rating}
              </div>
              <span>{landlord.properties} properties</span>
            </div>
          </div>
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="h-4 w-4 mr-2" />
          {landlord.responseTime}
        </div>

        <Separator />

        {/* Contact Method Selection */}
        <div className="space-y-3">
          <Label>How would you like to contact?</Label>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant={contactMethod === "message" ? "default" : "outline"}
              onClick={() => setContactMethod("message")}
              className="justify-start"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Send Message
            </Button>
            <Button
              variant={contactMethod === "call" ? "default" : "outline"}
              onClick={() => setContactMethod("call")}
              className="justify-start"
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
            <Button
              variant={contactMethod === "schedule" ? "default" : "outline"}
              onClick={() => setContactMethod("schedule")}
              className="justify-start"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Viewing
            </Button>
          </div>
        </div>

        {/* Message Form */}
        {contactMethod === "message" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="inquiry-type">Inquiry Type</Label>
              <Select value={inquiryType} onValueChange={setInquiryType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select inquiry type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Inquiry</SelectItem>
                  <SelectItem value="viewing">Schedule Viewing</SelectItem>
                  <SelectItem value="availability">Check Availability</SelectItem>
                  <SelectItem value="pricing">Pricing Details</SelectItem>
                  <SelectItem value="amenities">Amenities Questions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="move-in-date">Preferred Move-in Date</Label>
              <Input id="move-in-date" type="date" value={moveInDate} onChange={(e) => setMoveInDate(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder={`Hi ${landlord.name}, I'm interested in your property "${propertyTitle}". Could you please provide more details about...`}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="agree-terms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
              />
              <Label htmlFor="agree-terms" className="text-sm">
                I agree to share my contact details with the landlord
              </Label>
            </div>

            <Button onClick={handleSendMessage} disabled={!agreeToTerms} className="w-full">
              Send Message
            </Button>
          </div>
        )}

        {/* Call Now */}
        {contactMethod === "call" && (
          <div className="space-y-4">
            <div className="text-center p-6 bg-muted/30 rounded-lg">
              <Phone className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h4 className="font-medium mb-2">Ready to Call?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Click below to reveal the landlord&apos;s phone number and make a direct call.
              </p>
              <Button onClick={handleCallNow} className="w-full">
                <Phone className="h-4 w-4 mr-2" />
                Show Phone Number
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Your contact details will be shared with the landlord when you call.
            </p>
          </div>
        )}

        {/* Schedule Viewing */}
        {contactMethod === "schedule" && (
          <div className="space-y-4">
            <div className="text-center p-6 bg-muted/30 rounded-lg">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h4 className="font-medium mb-2">Schedule a Viewing</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Book a convenient time to visit the property and meet the landlord.
              </p>
              <Button onClick={handleScheduleViewing} className="w-full">
                <Calendar className="h-4 w-4 mr-2" />
                View Available Slots
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              You&apos;ll receive a confirmation email with viewing details.
            </p>
          </div>
        )}

        {/* Safety Tips */}
        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
          <h5 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Safety Tips</h5>
          <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
            <li>• Always visit the property in person before making any payments</li>
            <li>• Never share personal financial information over messages</li>
            <li>• Meet in public places for initial discussions</li>
            <li>• Verify the landlord&apos;s identity and property ownership</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
