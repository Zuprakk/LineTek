import { getDownloadURL, ref, uploadBytes, deleteObject } from 'firebase/storage';
import { firestore, storage } from '@/firebase';
import { v4 as uuidv4 } from 'uuid';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

// Sanitization helper functions
function sanitizeString(str: string): string {
  // Remove any HTML tags and trim whitespace
  return str.replace(/<[^>]*>/g, '').trim();
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
}

function generateSecureFilename(originalFilename: string): string {
  // Extract file extension and create a UUID-based filename to prevent directory traversal
  const fileExtension = originalFilename.split('.').pop()?.toLowerCase() || '';
  const allowedExtensions = ['pdf', 'zip', 'step', 'stp', 'dwg', 'jpg', 'jpeg', 'png', 'stl', 'iges', 'igs'];
  
  if (!allowedExtensions.includes(fileExtension)) {
    throw new Error('File type not allowed');
  }
  
  // Generate a secure filename using UUID
  return `${uuidv4()}.${fileExtension}`;
}

export type QuoteFormData = {
  name: string;
  email: string;
  company?: string;
  service: string;
  projectDescription: string;
};

export async function addQuoteRequest(data: QuoteFormData, file: File | null) {
  // Sanitize and validate inputs
  const sanitizedData = {
    name: sanitizeString(data.name),
    email: sanitizeString(data.email).toLowerCase(),
    company: data.company ? sanitizeString(data.company) : '',
    service: sanitizeString(data.service),
    projectDescription: sanitizeString(data.projectDescription),
  };
  
  // Additional validation
  if (!validateEmail(sanitizedData.email)) {
    throw new Error('Invalid email format');
  }
  
  if (sanitizedData.name.length < 2) {
    throw new Error('Name must be at least 2 characters');
  }
  
  if (sanitizedData.projectDescription.length < 10) {
    throw new Error('Description must be at least 10 characters');
  }

  // Prepare the quote data structure
  let quoteData: any = {
    contactInfo: {
      name: sanitizedData.name,
      email: sanitizedData.email,
      company: sanitizedData.company,
    },
    projectDetails: {
      service: sanitizedData.service,
      description: sanitizedData.projectDescription,
    },
    fileNames: [],
    status: 'new',
    createdAt: serverTimestamp(),
  };

  // If there's a file to upload, upload it to Firebase Storage
  if (file) {
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('File size exceeds 10MB limit');
    }

    // Generate a secure filename
    const secureFilename = generateSecureFilename(file.name);
    
    // Create a reference to the file in the quotes folder
    const fileRef = ref(storage, `quotes/${secureFilename}`);
    
    try {
      // Upload the file to Firebase Storage
      await uploadBytes(fileRef, file);
      
      // Get the download URL
      const downloadUrl = await getDownloadURL(fileRef);
      
      // Add the secure filename and URL to the quote data
      quoteData.fileNames = [secureFilename];
      quoteData.downloadUrls = [downloadUrl]; // Store URL separately if needed
    } catch (error) {
      console.error('Error uploading file:', error);
      throw new Error('Failed to upload file');
    }
  }

  const quotesCollection = collection(firestore, 'quotes');

  // Use the established non-blocking error handling pattern
  return addDoc(quotesCollection, quoteData).catch(async (serverError: any) => {
    const permissionError = new FirestorePermissionError({
      path: quotesCollection.path,
      operation: 'create',
      requestResourceData: quoteData,
    });
    // Do not use console.error, the emitter handles it.
    errorEmitter.emit('permission-error', permissionError);
    // Re-throw a generic error to be caught by the form's catch block
    throw new Error('Failed to submit quote request.');
  });
}

export async function deleteQuoteFile(filename: string) {
  try {
    // Create a reference to the file to delete
    const fileRef = ref(storage, `quotes/${filename}`);
    
    // Delete the file from Firebase Storage
    await deleteObject(fileRef);
    
    return true;
  } catch (error) {
    console.error('Error deleting file:', error);
    throw new Error('Failed to delete file');
  }
}