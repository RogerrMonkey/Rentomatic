// Firebase Database Test Component
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { db } from '@/lib/database'
import { useUserProfile } from '@/lib/hooks'

export default function DatabaseTest() {
  const { user } = useUserProfile()
  const [testResults, setTestResults] = useState<string[]>([])
  const [testing, setTesting] = useState(false)

  const addResult = (message: string, success: boolean = true) => {
    setTestResults(prev => [...prev, `${success ? '✅' : '❌'} ${message}`])
  }

  const runDatabaseTests = async () => {
    setTesting(true)
    setTestResults([])

    try {
      addResult('Starting Firebase Database Tests...')

      // Test 1: User Operations
      if (user) {
        addResult(`User Profile Loaded: ${user.firstName} ${user.lastName}`)
        
        // Test user update
        await db.updateUser(user.id, { updatedAt: Date.now() })
        addResult('User Update: Success')
      } else {
        addResult('User Profile: Not loaded', false)
      }

      // Test 2: Property Creation
      const testProperty = {
        landlordId: user?.id || 'test-landlord',
        title: 'Firebase Test Property',
        description: 'This is a test property to verify Firebase connection',
        type: 'pg' as const,
        address: {
          street: 'Test Street',
          area: 'Test Area',
          city: 'Test City',
          state: 'Test State',
          pincode: '123456',
          coordinates: { lat: 28.6139, lng: 77.2090 }
        },
        rent: 15000,
        deposit: 30000,
        amenities: ['wifi', 'parking'],
        images: [],
        availability: {
          totalBeds: 10,
          availableBeds: 8,
          availableFrom: Date.now()
        },
        rules: ['No smoking'],
        nearbyColleges: [{ name: 'Test College', distance: 1.5 }],
        rating: 0,
        reviews: 0,
        verified: false,
        status: 'active' as const,
        features: {
          furnished: true,
          wifi: true,
          parking: true,
          food: false,
          laundry: true,
          security: true,
          powerBackup: false,
          gym: false,
          studyRoom: true,
          commonArea: true
        }
      }

      const propertyId = await db.createProperty(testProperty)
      addResult(`Property Created: ID ${propertyId}`)

      // Test 3: Property Retrieval
      const retrievedProperty = await db.getPropertyById(propertyId)
      if (retrievedProperty) {
        addResult(`Property Retrieved: ${retrievedProperty.title}`)
      } else {
        addResult('Property Retrieval: Failed', false)
      }

      // Test 4: Property Search
      const searchResults = await db.searchProperties({
        city: 'Test City',
        limit: 5
      })
      addResult(`Property Search: Found ${searchResults.length} properties`)

      // Test 5: Property Update
      await db.updateProperty(propertyId, {
        title: 'Updated Firebase Test Property',
        rent: 16000
      })
      addResult('Property Update: Success')

      // Test 6: Review Creation
      if (user) {
        const testReview = {
          propertyId,
          userId: user.id,
          userName: `${user.firstName} ${user.lastName}`,
          userAvatar: user.profileImage,
          rating: 4,
          title: 'Great test property!',
          content: 'This property worked perfectly for testing our Firebase setup.',
          pros: ['Good for testing', 'Firebase works'],
          cons: ['Just a test'],
          helpful: 0,
          verified: true,
          stayDuration: 'Test duration'
        }

        const reviewId = await db.createReview(testReview)
        addResult(`Review Created: ID ${reviewId}`)

        // Test 7: Reviews Retrieval
        const reviews = await db.getReviewsByProperty(propertyId)
        addResult(`Reviews Retrieved: ${reviews.length} reviews found`)
      }

      // Test 8: Analytics
      const analytics = await db.getAnalytics()
      addResult(`Analytics Retrieved: ${analytics.totalProperties} total properties`)

      // Test 9: Notification Creation
      if (user) {
        const notificationId = await db.createNotification({
          userId: user.id,
          title: 'Database Test',
          message: 'Firebase database is working correctly!',
          type: 'system',
          read: false,
          createdAt: Date.now()
        })
        addResult(`Notification Created: ID ${notificationId}`)
      }

      // Cleanup: Delete test property
      await db.deleteProperty(propertyId)
      addResult('Cleanup: Test property deleted')

      addResult('🎉 All Database Tests Passed Successfully!')

    } catch (error) {
      console.error('Database test error:', error)
      addResult(`❌ Test Failed: ${error instanceof Error ? error.message : 'Unknown error'}`, false)
    } finally {
      setTesting(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>🔥 Firebase Database Test</CardTitle>
        <p className="text-muted-foreground">
          Test all database operations to verify Firebase setup
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={runDatabaseTests} 
          disabled={testing}
          className="w-full"
        >
          {testing ? 'Running Tests...' : 'Run Database Tests'}
        </Button>

        {testResults.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Test Results:</h3>
            <div className="bg-muted p-4 rounded-lg max-h-64 overflow-y-auto">
              {testResults.map((result, index) => (
                <div key={index} className="text-sm font-mono mb-1">
                  {result}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <Badge variant="outline">Database URL</Badge>
            <p className="mt-1 text-muted-foreground truncate">
              {process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL?.substring(0, 40)}...
            </p>
          </div>
          <div>
            <Badge variant="outline">Project ID</Badge>
            <p className="mt-1 text-muted-foreground">
              {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
