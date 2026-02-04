
import {
  signInWithEmailAndPassword,
  signOut,
  UserCredential,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { auth } from '@/firebase'; // Import the singleton auth instance

/**
 * Maps Firebase authentication error codes to user-friendly messages.
 * @param errorCode The error code from Firebase.
 * @returns A user-friendly error message.
 */
function mapAuthCodeToMessage(errorCode: string): string {
  switch (errorCode) {
    case 'auth/invalid-email':
      return 'Invalid email address format.';
    case 'auth/user-disabled':
      return 'This user account has been disabled.';
    case 'auth/user-not-found':
      return 'No user found with this email.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/invalid-credential':
        return 'Invalid credentials. Please check your email and password.';
    
    default:
      return 'An unknown error occurred. Please try again.';
  }
}

/**
 * Signs in a user with email and password and verifies admin privileges.
 * If the user is not an admin, they are immediately signed out.
 * @param email The user's email.
 * @param password The user's password.
 * @returns A promise that resolves on successful admin sign-in.
 * @throws An error with a user-friendly message on failure or if the user is not an admin.
 */
export async function signInUser(email: string, password: string): Promise<void> {
  let userCredential: UserCredential;
  try {
    userCredential = await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    if (error instanceof FirebaseError) {
      throw new Error(mapAuthCodeToMessage(error.code));
    }
    throw new Error('An unknown error occurred during sign-in.');
  }

  // After successful login, check for admin claim.
  try {
    const idTokenResult = await userCredential.user.getIdTokenResult();
    if (!idTokenResult.claims.admin) {
      // If not an admin, sign them out immediately.
      await signOut(auth);
      throw new Error('Permission Denied. This account does not have admin privileges.');
    }
  } catch (error) {
    // Catch the permission error or any other token-related errors.
    await signOut(auth); // Ensure sign-out on any error during claim check.
    if (error instanceof Error) {
        throw error; // Re-throw the specific error (e.g., "Permission Denied").
    }
    throw new Error('Could not verify admin status. Please try again.');
  }
}


/**
 * Signs out the current user using the shared auth instance.
 * @returns A promise that resolves on successful sign-out.
 */
export async function signOutUser(): Promise<void> {
  await signOut(auth);
}
