'use client'

import { useState, useEffect, useCallback } from 'react'
import { useUser } from '@clerk/nextjs'
import { db } from './database'
import { storageService } from './storage'
import { 
  User, 
  Property, 
  Booking, 
  Review, 
  Message, 
  Conversation, 
  Notification,
  Report 
} from './types'

// ===== USER HOOKS =====

export function useUserProfile() {
  const { user: clerkUser, isLoaded } = useUser()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoaded || !clerkUser) {
      setLoading(false)
      return
    }

    const fetchUser = async () => {
      try {
        setLoading(true)
        let dbUser = await db.getUserByClerkId(clerkUser.id)
        
        if (!dbUser) {
          // Create user in database if doesn't exist
          const userData = {
            clerkId: clerkUser.id,
            email: clerkUser.emailAddresses[0]?.emailAddress || '',
            firstName: clerkUser.firstName || '',
            lastName: clerkUser.lastName || '',
            role: 'student' as const,
            isVerified: clerkUser.emailAddresses[0]?.verification?.status === 'verified'
          }
          
          const userId = await db.createUser(userData)
          dbUser = await db.getUserById(userId)
        }
        
        setUser(dbUser)
        setError(null)
      } catch (err) {
        console.error('Error fetching user:', err)
        setError('Failed to load user profile')
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [clerkUser, isLoaded])

  const updateUser = useCallback(async (updates: Partial<User>) => {
    if (!user) return

    try {
      await db.updateUser(user.id, updates)
      setUser(prev => prev ? { ...prev, ...updates } : null)
    } catch (err) {
      console.error('Error updating user:', err)
      throw err
    }
  }, [user])

  return { user, loading, error, updateUser }
}

// ===== PROPERTY HOOKS =====

export function useProperties(filters?: {
  city?: string
  minRent?: number
  maxRent?: number
  type?: string
  amenities?: string[]
  limit?: number
}) {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true)
        const result = await db.searchProperties(filters || {})
        setProperties(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching properties:', err)
        setError('Failed to load properties')
      } finally {
        setLoading(false)
      }
    }

    fetchProperties()
  }, [JSON.stringify(filters)])

  return { properties, loading, error, refetch: () => setLoading(true) }
}

export function useProperty(propertyId: string) {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!propertyId) return

    const fetchProperty = async () => {
      try {
        setLoading(true)
        const result = await db.getPropertyById(propertyId)
        setProperty(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching property:', err)
        setError('Failed to load property')
      } finally {
        setLoading(false)
      }
    }

    fetchProperty()

    // Subscribe to real-time updates
    const unsubscribe = db.subscribeToPropertyChanges(propertyId, setProperty)
    return unsubscribe
  }, [propertyId])

  return { property, loading, error }
}

export function useLandlordProperties(landlordId?: string) {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!landlordId) return

    const fetchProperties = async () => {
      try {
        setLoading(true)
        const result = await db.getPropertiesByLandlord(landlordId)
        setProperties(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching landlord properties:', err)
        setError('Failed to load properties')
      } finally {
        setLoading(false)
      }
    }

    fetchProperties()
  }, [landlordId])

  const createProperty = useCallback(async (propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const propertyId = await db.createProperty(propertyData)
      const newProperty = await db.getPropertyById(propertyId)
      if (newProperty) {
        setProperties(prev => [...prev, newProperty])
      }
      return propertyId
    } catch (err) {
      console.error('Error creating property:', err)
      throw err
    }
  }, [])

  const updateProperty = useCallback(async (propertyId: string, updates: Partial<Property>) => {
    try {
      await db.updateProperty(propertyId, updates)
      setProperties(prev => 
        prev.map(p => p.id === propertyId ? { ...p, ...updates } : p)
      )
    } catch (err) {
      console.error('Error updating property:', err)
      throw err
    }
  }, [])

  const deleteProperty = useCallback(async (propertyId: string) => {
    try {
      await db.deleteProperty(propertyId)
      await storageService.cleanupPropertyFiles(propertyId)
      setProperties(prev => prev.filter(p => p.id !== propertyId))
    } catch (err) {
      console.error('Error deleting property:', err)
      throw err
    }
  }, [])

  return { 
    properties, 
    loading, 
    error, 
    createProperty, 
    updateProperty, 
    deleteProperty 
  }
}

// ===== BOOKING HOOKS =====

export function useBookings(userId?: string, role?: 'student' | 'landlord') {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId || !role) return

    const fetchBookings = async () => {
      try {
        setLoading(true)
        const result = role === 'student' 
          ? await db.getBookingsByStudent(userId)
          : await db.getBookingsByLandlord(userId)
        setBookings(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching bookings:', err)
        setError('Failed to load bookings')
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [userId, role])

  const createBooking = useCallback(async (bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const bookingId = await db.createBooking(bookingData)
      const newBooking = await db.getBookingById(bookingId)
      if (newBooking) {
        setBookings(prev => [...prev, newBooking])
      }
      return bookingId
    } catch (err) {
      console.error('Error creating booking:', err)
      throw err
    }
  }, [])

  const updateBooking = useCallback(async (bookingId: string, updates: Partial<Booking>) => {
    try {
      await db.updateBooking(bookingId, updates)
      setBookings(prev => 
        prev.map(b => b.id === bookingId ? { ...b, ...updates } : b)
      )
    } catch (err) {
      console.error('Error updating booking:', err)
      throw err
    }
  }, [])

  return { bookings, loading, error, createBooking, updateBooking }
}

// ===== REVIEW HOOKS =====

export function useReviews(propertyId?: string) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!propertyId) return

    const fetchReviews = async () => {
      try {
        setLoading(true)
        const result = await db.getReviewsByProperty(propertyId)
        setReviews(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching reviews:', err)
        setError('Failed to load reviews')
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [propertyId])

  const createReview = useCallback(async (reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const reviewId = await db.createReview(reviewData)
      const newReview = { ...reviewData, id: reviewId, createdAt: Date.now(), updatedAt: Date.now() }
      setReviews(prev => [...prev, newReview])
      return reviewId
    } catch (err) {
      console.error('Error creating review:', err)
      throw err
    }
  }, [])

  return { reviews, loading, error, createReview }
}

// ===== MESSAGE HOOKS =====

export function useConversations(userId?: string) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    const fetchConversations = async () => {
      try {
        setLoading(true)
        const result = await db.getConversationsByUser(userId)
        setConversations(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching conversations:', err)
        setError('Failed to load conversations')
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [userId])

  return { conversations, loading, error }
}

export function useMessages(conversationId?: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!conversationId) return

    setLoading(true)

    // Subscribe to real-time messages
    const unsubscribe = db.subscribeToMessages(conversationId, (newMessages) => {
      setMessages(newMessages)
      setLoading(false)
      setError(null)
    })

    return unsubscribe
  }, [conversationId])

  const sendMessage = useCallback(async (messageData: Omit<Message, 'id'>) => {
    try {
      await db.createMessage(messageData)
    } catch (err) {
      console.error('Error sending message:', err)
      throw err
    }
  }, [])

  return { messages, loading, error, sendMessage }
}

// ===== NOTIFICATION HOOKS =====

export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!userId) return

    const fetchNotifications = async () => {
      try {
        setLoading(true)
        const result = await db.getNotificationsByUser(userId)
        setNotifications(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching notifications:', err)
        setError('Failed to load notifications')
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()
  }, [userId])

  const markAsRead = useCallback(async (notificationId: string) => {
    try {
      await db.markNotificationAsRead(notificationId)
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      )
    } catch (err) {
      console.error('Error marking notification as read:', err)
      throw err
    }
  }, [])

  const unreadCount = notifications.filter(n => !n.read).length

  return { notifications, loading, error, markAsRead, unreadCount }
}

// ===== FILE UPLOAD HOOKS =====

export function useFileUpload() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const uploadPropertyImages = useCallback(async (propertyId: string, files: File[]) => {
    try {
      setUploading(true)
      setError(null)
      
      // Validate files
      for (const file of files) {
        const validation = storageService.validateImageFile(file)
        if (!validation.valid) {
          throw new Error(validation.error)
        }
      }
      
      const urls = await storageService.uploadPropertyImages(propertyId, files)
      setUploading(false)
      return urls
    } catch (err) {
      console.error('Error uploading images:', err)
      setError(err instanceof Error ? err.message : 'Upload failed')
      setUploading(false)
      throw err
    }
  }, [])

  const uploadUserAvatar = useCallback(async (userId: string, file: File) => {
    try {
      setUploading(true)
      setError(null)
      
      const validation = storageService.validateImageFile(file)
      if (!validation.valid) {
        throw new Error(validation.error)
      }
      
      const url = await storageService.uploadUserAvatar(userId, file)
      setUploading(false)
      return url
    } catch (err) {
      console.error('Error uploading avatar:', err)
      setError(err instanceof Error ? err.message : 'Upload failed')
      setUploading(false)
      throw err
    }
  }, [])

  const uploadDocument = useCallback(async (
    userId: string, 
    file: File, 
    documentType: 'identity' | 'verification' | 'agreement'
  ) => {
    try {
      setUploading(true)
      setError(null)
      
      const validation = storageService.validateDocumentFile(file)
      if (!validation.valid) {
        throw new Error(validation.error)
      }
      
      const url = await storageService.uploadDocument(userId, file, documentType)
      setUploading(false)
      return url
    } catch (err) {
      console.error('Error uploading document:', err)
      setError(err instanceof Error ? err.message : 'Upload failed')
      setUploading(false)
      throw err
    }
  }, [])

  return {
    uploading,
    progress,
    error,
    uploadPropertyImages,
    uploadUserAvatar,
    uploadDocument
  }
}

// ===== ADMIN HOOKS =====

export function useAdminReports() {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true)
        const result = await db.getAllReports()
        setReports(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching reports:', err)
        setError('Failed to load reports')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const updateReport = useCallback(async (reportId: string, updates: Partial<Report>) => {
    try {
      await db.updateReport(reportId, updates)
      setReports(prev => 
        prev.map(r => r.id === reportId ? { ...r, ...updates } : r)
      )
    } catch (err) {
      console.error('Error updating report:', err)
      throw err
    }
  }, [])

  return { reports, loading, error, updateReport }
}

export function useAnalytics() {
  const [analytics, setAnalytics] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        const result = await db.getAnalytics()
        setAnalytics(result)
        setError(null)
      } catch (err) {
        console.error('Error fetching analytics:', err)
        setError('Failed to load analytics')
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  return { analytics, loading, error }
}
