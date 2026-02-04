import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, Storage } from 'firebase/storage';

// Securely load Firebase configuration from environment variables.
// These variables must be prefixed with NEXT_PUBLIC_ to be available on the client.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// This ensures that Firebase is initialized only once (singleton pattern).
// The `getApps().length` check prevents re-initialization during hot-reloads in development.
const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Get singleton instances of Firebase services.
const auth: Auth = getAuth(app);
const firestore: Firestore = getFirestore(app);
const storage: Storage = getStorage(app);

// Export the initialized services to be used as singletons throughout the application.
export { app, auth, firestore, storage };