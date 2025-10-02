import { 
  ref, 
  push, 
  set, 
  get, 
  update, 
  remove, 
  query, 
  orderByChild, 
  equalTo, 
  limitToFirst, 
  limitToLast,
  startAt,
  endAt,
  onValue,
  off,
  serverTimestamp,
  child
} from 'firebase/database'
import { database } from './firebase'
import { 
  User, 
  Property, 
  Booking, 
  Review, 
  Message, 
  Conversation, 
  Report, 
  Analytics, 
  Notification 
} from './types'

export class DatabaseService {
  // ===== USER OPERATIONS =====
  
  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const usersRef = ref(database, 'users')
      const newUserRef = push(usersRef)
      const userId = newUserRef.key!
      
      const user: User = {
        ...userData,
        id: userId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newUserRef, user)
      return userId
    } catch (error) {
      console.error('Error creating user:', error)
      throw error
    }
  }
  
  async getUserById(userId: string): Promise<User | null> {
    try {
      const userRef = ref(database, `users/${userId}`)
      const snapshot = await get(userRef)
      return snapshot.exists() ? snapshot.val() : null
    } catch (error) {
      console.error('Error getting user:', error)
      throw error
    }
  }
  
  async getUserByClerkId(clerkId: string): Promise<User | null> {
    try {
      const usersRef = ref(database, 'users')
      const q = query(usersRef, orderByChild('clerkId'), equalTo(clerkId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        const users = snapshot.val()
        const userId = Object.keys(users)[0]
        return users[userId]
      }
      return null
    } catch (error) {
      console.error('Error getting user by Clerk ID:', error)
      throw error
    }
  }
  
  async updateUser(userId: string, updates: Partial<User>): Promise<void> {
    try {
      const userRef = ref(database, `users/${userId}`)
      await update(userRef, {
        ...updates,
        updatedAt: Date.now()
      })
    } catch (error) {
      console.error('Error updating user:', error)
      throw error
    }
  }
  
  async deleteUser(userId: string): Promise<void> {
    try {
      const userRef = ref(database, `users/${userId}`)
      await remove(userRef)
    } catch (error) {
      console.error('Error deleting user:', error)
      throw error
    }
  }
  
  // ===== PROPERTY OPERATIONS =====
  
  async createProperty(propertyData: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const propertiesRef = ref(database, 'properties')
      const newPropertyRef = push(propertiesRef)
      const propertyId = newPropertyRef.key!
      
      const property: Property = {
        ...propertyData,
        id: propertyId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newPropertyRef, property)
      return propertyId
    } catch (error) {
      console.error('Error creating property:', error)
      throw error
    }
  }
  
  async getPropertyById(propertyId: string): Promise<Property | null> {
    try {
      const propertyRef = ref(database, `properties/${propertyId}`)
      const snapshot = await get(propertyRef)
      return snapshot.exists() ? snapshot.val() : null
    } catch (error) {
      console.error('Error getting property:', error)
      throw error
    }
  }
  
  async getPropertiesByLandlord(landlordId: string): Promise<Property[]> {
    try {
      const propertiesRef = ref(database, 'properties')
      const q = query(propertiesRef, orderByChild('landlordId'), equalTo(landlordId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return Object.values(snapshot.val())
      }
      return []
    } catch (error) {
      console.error('Error getting properties by landlord:', error)
      throw error
    }
  }
  
  async searchProperties(filters: {
    city?: string
    minRent?: number
    maxRent?: number
    type?: string
    amenities?: string[]
    limit?: number
  }): Promise<Property[]> {
    try {
      const propertiesRef = ref(database, 'properties')
      let q = query(propertiesRef, orderByChild('status'), equalTo('active'))
      
      if (filters.limit) {
        q = query(q, limitToFirst(filters.limit))
      }
      
      const snapshot = await get(q)
      
      if (!snapshot.exists()) return []
      
      let properties: Property[] = Object.values(snapshot.val())
      
      // Client-side filtering for complex queries
      if (filters.city) {
        properties = properties.filter(p => 
          p.address.city.toLowerCase().includes(filters.city!.toLowerCase())
        )
      }
      
      if (filters.minRent) {
        properties = properties.filter(p => p.rent >= filters.minRent!)
      }
      
      if (filters.maxRent) {
        properties = properties.filter(p => p.rent <= filters.maxRent!)
      }
      
      if (filters.type) {
        properties = properties.filter(p => p.type === filters.type)
      }
      
      if (filters.amenities && filters.amenities.length > 0) {
        properties = properties.filter(p => 
          filters.amenities!.every(amenity => p.amenities.includes(amenity))
        )
      }
      
      return properties
    } catch (error) {
      console.error('Error searching properties:', error)
      throw error
    }
  }
  
  async updateProperty(propertyId: string, updates: Partial<Property>): Promise<void> {
    try {
      const propertyRef = ref(database, `properties/${propertyId}`)
      await update(propertyRef, {
        ...updates,
        updatedAt: Date.now()
      })
    } catch (error) {
      console.error('Error updating property:', error)
      throw error
    }
  }
  
  async deleteProperty(propertyId: string): Promise<void> {
    try {
      const propertyRef = ref(database, `properties/${propertyId}`)
      await remove(propertyRef)
    } catch (error) {
      console.error('Error deleting property:', error)
      throw error
    }
  }
  
  // ===== BOOKING OPERATIONS =====
  
  async createBooking(bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const bookingsRef = ref(database, 'bookings')
      const newBookingRef = push(bookingsRef)
      const bookingId = newBookingRef.key!
      
      const booking: Booking = {
        ...bookingData,
        id: bookingId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newBookingRef, booking)
      return bookingId
    } catch (error) {
      console.error('Error creating booking:', error)
      throw error
    }
  }
  
  async getBookingById(bookingId: string): Promise<Booking | null> {
    try {
      const bookingRef = ref(database, `bookings/${bookingId}`)
      const snapshot = await get(bookingRef)
      return snapshot.exists() ? snapshot.val() : null
    } catch (error) {
      console.error('Error getting booking:', error)
      throw error
    }
  }
  
  async getBookingsByStudent(studentId: string): Promise<Booking[]> {
    try {
      const bookingsRef = ref(database, 'bookings')
      const q = query(bookingsRef, orderByChild('studentId'), equalTo(studentId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return Object.values(snapshot.val())
      }
      return []
    } catch (error) {
      console.error('Error getting bookings by student:', error)
      throw error
    }
  }
  
  async getBookingsByLandlord(landlordId: string): Promise<Booking[]> {
    try {
      const bookingsRef = ref(database, 'bookings')
      const q = query(bookingsRef, orderByChild('landlordId'), equalTo(landlordId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return Object.values(snapshot.val())
      }
      return []
    } catch (error) {
      console.error('Error getting bookings by landlord:', error)
      throw error
    }
  }
  
  async updateBooking(bookingId: string, updates: Partial<Booking>): Promise<void> {
    try {
      const bookingRef = ref(database, `bookings/${bookingId}`)
      await update(bookingRef, {
        ...updates,
        updatedAt: Date.now()
      })
    } catch (error) {
      console.error('Error updating booking:', error)
      throw error
    }
  }
  
  // ===== REVIEW OPERATIONS =====
  
  async createReview(reviewData: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const reviewsRef = ref(database, 'reviews')
      const newReviewRef = push(reviewsRef)
      const reviewId = newReviewRef.key!
      
      const review: Review = {
        ...reviewData,
        id: reviewId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newReviewRef, review)
      
      // Update property rating
      await this.updatePropertyRating(reviewData.propertyId)
      
      return reviewId
    } catch (error) {
      console.error('Error creating review:', error)
      throw error
    }
  }
  
  async getReviewsByProperty(propertyId: string): Promise<Review[]> {
    try {
      const reviewsRef = ref(database, 'reviews')
      const q = query(reviewsRef, orderByChild('propertyId'), equalTo(propertyId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return Object.values(snapshot.val())
      }
      return []
    } catch (error) {
      console.error('Error getting reviews by property:', error)
      throw error
    }
  }
  
  private async updatePropertyRating(propertyId: string): Promise<void> {
    try {
      const reviews = await this.getReviewsByProperty(propertyId)
      if (reviews.length === 0) return
      
      const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0)
      const averageRating = totalRating / reviews.length
      
      await this.updateProperty(propertyId, {
        rating: Number(averageRating.toFixed(1)),
        reviews: reviews.length
      })
    } catch (error) {
      console.error('Error updating property rating:', error)
      throw error
    }
  }
  
  // ===== MESSAGE OPERATIONS =====
  
  async createMessage(messageData: Omit<Message, 'id'>): Promise<string> {
    try {
      const messagesRef = ref(database, 'messages')
      const newMessageRef = push(messagesRef)
      const messageId = newMessageRef.key!
      
      const message: Message = {
        ...messageData,
        id: messageId
      }
      
      await set(newMessageRef, message)
      
      // Update conversation
      await this.updateConversation(messageData.conversationId, {
        lastMessage: messageData.content,
        lastMessageTime: messageData.timestamp,
        updatedAt: Date.now()
      })
      
      return messageId
    } catch (error) {
      console.error('Error creating message:', error)
      throw error
    }
  }
  
  async getMessagesByConversation(conversationId: string): Promise<Message[]> {
    try {
      const messagesRef = ref(database, 'messages')
      const q = query(messagesRef, orderByChild('conversationId'), equalTo(conversationId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return (Object.values(snapshot.val()) as Message[]).sort((a, b) => a.timestamp - b.timestamp)
      }
      return []
    } catch (error) {
      console.error('Error getting messages by conversation:', error)
      throw error
    }
  }
  
  // ===== CONVERSATION OPERATIONS =====
  
  async createConversation(conversationData: Omit<Conversation, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const conversationsRef = ref(database, 'conversations')
      const newConversationRef = push(conversationsRef)
      const conversationId = newConversationRef.key!
      
      const conversation: Conversation = {
        ...conversationData,
        id: conversationId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newConversationRef, conversation)
      return conversationId
    } catch (error) {
      console.error('Error creating conversation:', error)
      throw error
    }
  }
  
  async getConversationsByUser(userId: string): Promise<Conversation[]> {
    try {
      const conversationsRef = ref(database, 'conversations')
      const snapshot = await get(conversationsRef)
      
      if (!snapshot.exists()) return []
      
      const conversations: Conversation[] = Object.values(snapshot.val())
      return conversations.filter(conv => conv.participants.includes(userId))
    } catch (error) {
      console.error('Error getting conversations by user:', error)
      throw error
    }
  }
  
  async updateConversation(conversationId: string, updates: Partial<Conversation>): Promise<void> {
    try {
      const conversationRef = ref(database, `conversations/${conversationId}`)
      await update(conversationRef, {
        ...updates,
        updatedAt: Date.now()
      })
    } catch (error) {
      console.error('Error updating conversation:', error)
      throw error
    }
  }
  
  // ===== REPORT OPERATIONS =====
  
  async createReport(reportData: Omit<Report, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const reportsRef = ref(database, 'reports')
      const newReportRef = push(reportsRef)
      const reportId = newReportRef.key!
      
      const report: Report = {
        ...reportData,
        id: reportId,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      
      await set(newReportRef, report)
      return reportId
    } catch (error) {
      console.error('Error creating report:', error)
      throw error
    }
  }
  
  async getAllReports(): Promise<Report[]> {
    try {
      const reportsRef = ref(database, 'reports')
      const q = query(reportsRef, orderByChild('createdAt'))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return Object.values(snapshot.val())
      }
      return []
    } catch (error) {
      console.error('Error getting all reports:', error)
      throw error
    }
  }
  
  async updateReport(reportId: string, updates: Partial<Report>): Promise<void> {
    try {
      const reportRef = ref(database, `reports/${reportId}`)
      await update(reportRef, {
        ...updates,
        updatedAt: Date.now()
      })
    } catch (error) {
      console.error('Error updating report:', error)
      throw error
    }
  }
  
  // ===== NOTIFICATION OPERATIONS =====
  
  async createNotification(notificationData: Omit<Notification, 'id'>): Promise<string> {
    try {
      const notificationsRef = ref(database, 'notifications')
      const newNotificationRef = push(notificationsRef)
      const notificationId = newNotificationRef.key!
      
      const notification: Notification = {
        ...notificationData,
        id: notificationId
      }
      
      await set(newNotificationRef, notification)
      return notificationId
    } catch (error) {
      console.error('Error creating notification:', error)
      throw error
    }
  }
  
  async getNotificationsByUser(userId: string): Promise<Notification[]> {
    try {
      const notificationsRef = ref(database, 'notifications')
      const q = query(notificationsRef, orderByChild('userId'), equalTo(userId))
      const snapshot = await get(q)
      
      if (snapshot.exists()) {
        return (Object.values(snapshot.val()) as Notification[]).sort((a, b) => b.createdAt - a.createdAt)
      }
      return []
    } catch (error) {
      console.error('Error getting notifications by user:', error)
      throw error
    }
  }
  
  async markNotificationAsRead(notificationId: string): Promise<void> {
    try {
      const notificationRef = ref(database, `notifications/${notificationId}`)
      await update(notificationRef, { read: true })
    } catch (error) {
      console.error('Error marking notification as read:', error)
      throw error
    }
  }
  
  // ===== ANALYTICS OPERATIONS =====
  
  async getAnalytics(): Promise<Analytics> {
    try {
      const [users, properties, bookings] = await Promise.all([
        this.getAllUsers(),
        this.getAllProperties(),
        this.getAllBookings()
      ])
      
      const now = Date.now()
      const monthAgo = now - (30 * 24 * 60 * 60 * 1000)
      
      const monthlySignups = users.filter(user => user.createdAt > monthAgo).length
      const monthlyListings = properties.filter(property => property.createdAt > monthAgo).length
      
      // Calculate top cities
      const cityCount: { [key: string]: number } = {}
      properties.forEach(property => {
        const city = property.address.city
        cityCount[city] = (cityCount[city] || 0) + 1
      })
      
      const topCities = Object.entries(cityCount)
        .map(([name, count]) => ({
          name,
          count,
          percentage: Math.round((count / properties.length) * 100)
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)
      
      // Recent activity (last 10 activities)
      const recentActivity = [
        ...users.slice(-5).map(user => ({
          type: 'user',
          action: 'New user registered',
          time: user.createdAt,
          user: `${user.firstName} ${user.lastName}`
        })),
        ...properties.slice(-5).map(property => ({
          type: 'property',
          action: 'New property listed',
          time: property.createdAt,
          user: property.landlordId
        }))
      ].sort((a, b) => b.time - a.time).slice(0, 10)
      
      return {
        totalUsers: users.length,
        totalProperties: properties.length,
        totalBookings: bookings.length,
        monthlySignups,
        monthlyListings,
        topCities,
        recentActivity
      }
    } catch (error) {
      console.error('Error getting analytics:', error)
      throw error
    }
  }
  
  // ===== HELPER METHODS =====
  
  private async getAllUsers(): Promise<User[]> {
    try {
      const usersRef = ref(database, 'users')
      const snapshot = await get(usersRef)
      return snapshot.exists() ? Object.values(snapshot.val()) : []
    } catch (error) {
      console.error('Error getting all users:', error)
      return []
    }
  }
  
  private async getAllProperties(): Promise<Property[]> {
    try {
      const propertiesRef = ref(database, 'properties')
      const snapshot = await get(propertiesRef)
      return snapshot.exists() ? Object.values(snapshot.val()) : []
    } catch (error) {
      console.error('Error getting all properties:', error)
      return []
    }
  }
  
  private async getAllBookings(): Promise<Booking[]> {
    try {
      const bookingsRef = ref(database, 'bookings')
      const snapshot = await get(bookingsRef)
      return snapshot.exists() ? Object.values(snapshot.val()) : []
    } catch (error) {
      console.error('Error getting all bookings:', error)
      return []
    }
  }
  
  // ===== REAL-TIME SUBSCRIPTIONS =====
  
  subscribeToUserChanges(userId: string, callback: (user: User | null) => void): () => void {
    const userRef = ref(database, `users/${userId}`)
    onValue(userRef, (snapshot) => {
      callback(snapshot.exists() ? snapshot.val() : null)
    })
    
    return () => off(userRef)
  }
  
  subscribeToPropertyChanges(propertyId: string, callback: (property: Property | null) => void): () => void {
    const propertyRef = ref(database, `properties/${propertyId}`)
    onValue(propertyRef, (snapshot) => {
      callback(snapshot.exists() ? snapshot.val() : null)
    })
    
    return () => off(propertyRef)
  }
  
  subscribeToMessages(conversationId: string, callback: (messages: Message[]) => void): () => void {
    const messagesRef = ref(database, 'messages')
    const q = query(messagesRef, orderByChild('conversationId'), equalTo(conversationId))
    
    onValue(q, (snapshot) => {
      if (snapshot.exists()) {
        const messages = (Object.values(snapshot.val()) as Message[]).sort((a, b) => a.timestamp - b.timestamp)
        callback(messages)
      } else {
        callback([])
      }
    })
    
    return () => off(q)
  }
}

// Export singleton instance
export const db = new DatabaseService()
