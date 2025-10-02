import { 
  ref as storageRef, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject, 
  listAll,
  getMetadata,
  uploadBytesResumable,
  UploadTask
} from 'firebase/storage'
import { storage } from './firebase'

export class StorageService {
  
  // ===== PROPERTY IMAGE OPERATIONS =====
  
  async uploadPropertyImage(
    propertyId: string, 
    file: File, 
    fileName?: string
  ): Promise<string> {
    try {
      const timestamp = Date.now()
      const finalFileName = fileName || `${timestamp}_${file.name}`
      const imageRef = storageRef(storage, `properties/${propertyId}/${finalFileName}`)
      
      const snapshot = await uploadBytes(imageRef, file)
      const downloadURL = await getDownloadURL(snapshot.ref)
      
      return downloadURL
    } catch (error) {
      console.error('Error uploading property image:', error)
      throw error
    }
  }
  
  async uploadPropertyImages(propertyId: string, files: File[]): Promise<string[]> {
    try {
      const uploadPromises = files.map((file, index) => 
        this.uploadPropertyImage(propertyId, file, `image_${index + 1}_${file.name}`)
      )
      
      return await Promise.all(uploadPromises)
    } catch (error) {
      console.error('Error uploading property images:', error)
      throw error
    }
  }
  
  async deletePropertyImage(propertyId: string, imageUrl: string): Promise<void> {
    try {
      // Extract the file path from the URL
      const path = this.extractPathFromUrl(imageUrl)
      if (path) {
        const imageRef = storageRef(storage, path)
        await deleteObject(imageRef)
      }
    } catch (error) {
      console.error('Error deleting property image:', error)
      throw error
    }
  }
  
  async getPropertyImages(propertyId: string): Promise<string[]> {
    try {
      const propertyImagesRef = storageRef(storage, `properties/${propertyId}`)
      const result = await listAll(propertyImagesRef)
      
      const urlPromises = result.items.map(itemRef => getDownloadURL(itemRef))
      return await Promise.all(urlPromises)
    } catch (error) {
      console.error('Error getting property images:', error)
      throw error
    }
  }
  
  // ===== USER AVATAR OPERATIONS =====
  
  async uploadUserAvatar(userId: string, file: File): Promise<string> {
    try {
      const avatarRef = storageRef(storage, `users/${userId}/avatar.${file.name.split('.').pop()}`)
      
      const snapshot = await uploadBytes(avatarRef, file)
      const downloadURL = await getDownloadURL(snapshot.ref)
      
      return downloadURL
    } catch (error) {
      console.error('Error uploading user avatar:', error)
      throw error
    }
  }
  
  async deleteUserAvatar(userId: string, avatarUrl: string): Promise<void> {
    try {
      const path = this.extractPathFromUrl(avatarUrl)
      if (path) {
        const avatarRef = storageRef(storage, path)
        await deleteObject(avatarRef)
      }
    } catch (error) {
      console.error('Error deleting user avatar:', error)
      throw error
    }
  }
  
  // ===== DOCUMENT OPERATIONS =====
  
  async uploadDocument(
    userId: string, 
    file: File, 
    documentType: 'identity' | 'verification' | 'agreement'
  ): Promise<string> {
    try {
      const timestamp = Date.now()
      const documentRef = storageRef(
        storage, 
        `documents/${userId}/${documentType}/${timestamp}_${file.name}`
      )
      
      const snapshot = await uploadBytes(documentRef, file)
      const downloadURL = await getDownloadURL(snapshot.ref)
      
      return downloadURL
    } catch (error) {
      console.error('Error uploading document:', error)
      throw error
    }
  }
  
  async deleteDocument(documentUrl: string): Promise<void> {
    try {
      const path = this.extractPathFromUrl(documentUrl)
      if (path) {
        const documentRef = storageRef(storage, path)
        await deleteObject(documentRef)
      }
    } catch (error) {
      console.error('Error deleting document:', error)
      throw error
    }
  }
  
  // ===== MESSAGE ATTACHMENTS =====
  
  async uploadMessageAttachment(
    conversationId: string, 
    file: File, 
    messageId: string
  ): Promise<string> {
    try {
      const attachmentRef = storageRef(
        storage, 
        `messages/${conversationId}/${messageId}/${file.name}`
      )
      
      const snapshot = await uploadBytes(attachmentRef, file)
      const downloadURL = await getDownloadURL(snapshot.ref)
      
      return downloadURL
    } catch (error) {
      console.error('Error uploading message attachment:', error)
      throw error
    }
  }
  
  // ===== RESUMABLE UPLOADS FOR LARGE FILES =====
  
  uploadLargeFile(
    path: string, 
    file: File, 
    onProgress?: (progress: number) => void
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const fileRef = storageRef(storage, path)
      const uploadTask = uploadBytesResumable(fileRef, file)
      
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          if (onProgress) {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
            onProgress(progress)
          }
        },
        (error) => {
          console.error('Error uploading large file:', error)
          reject(error)
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
            resolve(downloadURL)
          } catch (error) {
            reject(error)
          }
        }
      )
    })
  }
  
  // ===== UTILITY METHODS =====
  
  private extractPathFromUrl(url: string): string | null {
    try {
      const urlParts = url.split('/')
      const pathIndex = urlParts.findIndex(part => part.includes('o'))
      if (pathIndex !== -1 && pathIndex + 1 < urlParts.length) {
        const encodedPath = urlParts[pathIndex + 1].split('?')[0]
        return decodeURIComponent(encodedPath)
      }
      return null
    } catch (error) {
      console.error('Error extracting path from URL:', error)
      return null
    }
  }
  
  async getFileMetadata(url: string): Promise<any> {
    try {
      const path = this.extractPathFromUrl(url)
      if (path) {
        const fileRef = storageRef(storage, path)
        return await getMetadata(fileRef)
      }
      return null
    } catch (error) {
      console.error('Error getting file metadata:', error)
      throw error
    }
  }
  
  validateImageFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 5 * 1024 * 1024 // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    
    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid file type. Only JPEG, PNG, and WebP images are allowed.'
      }
    }
    
    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'File size too large. Maximum size is 5MB.'
      }
    }
    
    return { valid: true }
  }
  
  validateDocumentFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
    
    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid file type. Only PDF, images, and Word documents are allowed.'
      }
    }
    
    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'File size too large. Maximum size is 10MB.'
      }
    }
    
    return { valid: true }
  }
  
  // ===== BATCH OPERATIONS =====
  
  async deleteMultipleFiles(urls: string[]): Promise<void> {
    try {
      const deletePromises = urls.map(url => {
        const path = this.extractPathFromUrl(url)
        if (path) {
          const fileRef = storageRef(storage, path)
          return deleteObject(fileRef)
        }
        return Promise.resolve()
      })
      
      await Promise.all(deletePromises)
    } catch (error) {
      console.error('Error deleting multiple files:', error)
      throw error
    }
  }
  
  async cleanupUserFiles(userId: string): Promise<void> {
    try {
      const userFolderRef = storageRef(storage, `users/${userId}`)
      const result = await listAll(userFolderRef)
      
      const deletePromises = result.items.map(itemRef => deleteObject(itemRef))
      await Promise.all(deletePromises)
      
      // Also clean up user documents
      const documentsRef = storageRef(storage, `documents/${userId}`)
      const documentsResult = await listAll(documentsRef)
      const deleteDocumentPromises = documentsResult.items.map(itemRef => deleteObject(itemRef))
      await Promise.all(deleteDocumentPromises)
    } catch (error) {
      console.error('Error cleaning up user files:', error)
      throw error
    }
  }
  
  async cleanupPropertyFiles(propertyId: string): Promise<void> {
    try {
      const propertyFolderRef = storageRef(storage, `properties/${propertyId}`)
      const result = await listAll(propertyFolderRef)
      
      const deletePromises = result.items.map(itemRef => deleteObject(itemRef))
      await Promise.all(deletePromises)
    } catch (error) {
      console.error('Error cleaning up property files:', error)
      throw error
    }
  }
}

// Export singleton instance
export const storageService = new StorageService()
