// Database Types and Interfaces

export interface User {
  id: string
  clerkId: string
  email: string
  firstName: string
  lastName: string
  role: 'student' | 'landlord' | 'admin'
  phoneNumber?: string
  college?: string
  profileImage?: string
  createdAt: number
  updatedAt: number
  isVerified: boolean
  preferences?: UserPreferences
}

export interface UserPreferences {
  budget: {
    min: number
    max: number
  }
  preferredAreas: string[]
  amenities: string[]
  roomType: 'single' | 'shared' | 'any'
  notificationsEnabled: boolean
}

export interface Property {
  id: string
  landlordId: string
  title: string
  description: string
  type: 'pg' | 'hostel' | 'flat' | 'room'
  address: {
    street: string
    area: string
    city: string
    state: string
    pincode: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  rent: number
  deposit: number
  amenities: string[]
  images: string[]
  availability: {
    totalBeds: number
    availableBeds: number
    availableFrom: number
  }
  rules: string[]
  nearbyColleges: {
    name: string
    distance: number
  }[]
  rating: number
  reviews: number
  verified: boolean
  status: 'active' | 'inactive' | 'pending' | 'rejected'
  createdAt: number
  updatedAt: number
  features: PropertyFeatures
}

export interface PropertyFeatures {
  furnished: boolean
  wifi: boolean
  parking: boolean
  food: boolean
  laundry: boolean
  security: boolean
  powerBackup: boolean
  gym: boolean
  studyRoom: boolean
  commonArea: boolean
}

export interface Booking {
  id: string
  propertyId: string
  studentId: string
  landlordId: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  checkIn: number
  checkOut: number
  totalAmount: number
  paymentStatus: 'pending' | 'paid' | 'refunded'
  createdAt: number
  updatedAt: number
  notes?: string
}

export interface Review {
  id: string
  propertyId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  pros: string[]
  cons: string[]
  helpful: number
  verified: boolean
  stayDuration: string
  createdAt: number
  updatedAt: number
}

export interface Message {
  id: string
  conversationId: string
  senderId: string
  receiverId: string
  content: string
  type: 'text' | 'image' | 'document'
  timestamp: number
  read: boolean
}

export interface Conversation {
  id: string
  participants: string[]
  propertyId?: string
  lastMessage: string
  lastMessageTime: number
  unreadCount: {
    [userId: string]: number
  }
  createdAt: number
  updatedAt: number
}

export interface Report {
  id: string
  reporterId: string
  targetType: 'property' | 'user'
  targetId: string
  reason: string
  description: string
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed'
  createdAt: number
  updatedAt: number
}

export interface Analytics {
  totalUsers: number
  totalProperties: number
  totalBookings: number
  monthlySignups: number
  monthlyListings: number
  topCities: {
    name: string
    count: number
    percentage: number
  }[]
  recentActivity: {
    type: string
    action: string
    time: number
    user: string
  }[]
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'booking' | 'message' | 'review' | 'system'
  read: boolean
  data?: any
  createdAt: number
}
