
// This script is used to grant admin privileges to a user by setting a custom claim.
// It must be run in a secure Node.js environment with the Firebase Admin SDK.

// To use this script:
// 1. Ensure you have `firebase-admin` installed (`npm install firebase-admin`).
// 2. Download your Firebase project's service account key (JSON file) from:
//    Firebase Console > Project Settings > Service accounts > Generate new private key.
// 3. Set the `GOOGLE_APPLICATION_CREDENTIALS` environment variable to the path of your key file:
//    export GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/serviceAccountKey.json"
// 4. Set the `FIREBASE_PROJECT_ID` environment variable to your Firebase Project ID.
//    export FIREBASE_PROJECT_ID="your-project-id"
// 5. Run the script with the user's email as an argument:
//    node src/lib/admin-scripts/set-admin-claim.js someuser@example.com

const admin = require('firebase-admin');

// The email of the user to make an admin.
const userEmail = process.argv[2];

if (!userEmail) {
  console.error('Error: Please provide the user\'s email as a command-line argument.');
  process.exit(1);
}

// Initialize the Firebase Admin SDK.
// It automatically uses the service account credentials from the GOOGLE_APPLICATION_CREDENTIALS env var.
// The conditional check prevents re-initializing the app if the script is ever used in a hot-reloading environment.
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.applicationDefault(),
        databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
    });
}


async function setAdminClaim() {
  try {
    // Look up the user by email.
    const user = await admin.auth().getUserByEmail(userEmail);

    // Set the custom claim.
    await admin.auth().setCustomUserClaims(user.uid, { admin: true });

    console.log(`Success! Custom claim { admin: true } has been set for user: ${userEmail} (UID: ${user.uid})`);
    console.log('The user will have admin privileges on their next sign-in or token refresh.');

  } catch (error) {
    console.error(`Error setting custom claim for ${userEmail}:`, error.message);
    if (error.code === 'auth/user-not-found') {
        console.log('Please make sure the user exists in Firebase Authentication.');
    }
    process.exit(1);
  }
}

setAdminClaim();
