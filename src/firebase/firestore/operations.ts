import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type QuoteFormData = {
  name: string;
  email: string;
  company?: string;
  service: string;
  projectDescription: string;
};

// Sanitization helper functions
function sanitizeString(str: string): string {
  // Remove any HTML tags and trim whitespace
  return str.replace(/<[^>]*>/g, '').trim();
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  return emailRegex.test(email);
}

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

  const quoteData = {
    contactInfo: {
      name: sanitizedData.name,
      email: sanitizedData.email,
      company: sanitizedData.company,
    },
    projectDetails: {
      service: sanitizedData.service,
      description: sanitizedData.projectDescription,
    },
    fileNames: file ? [sanitizeString(file.name)] : [],
    status: 'new',
    createdAt: serverTimestamp(),
  };

  const quotesCollection = collection(firestore, 'quotes');

  // Use the established non-blocking error handling pattern
  addDoc(quotesCollection, quoteData).catch(async (serverError: any) => {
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