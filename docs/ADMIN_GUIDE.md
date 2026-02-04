
# Admin User Setup and Testing Guide

This guide explains how to create a test admin user and verify their access levels in the application. Since public registration has been removed for security, new admin users must be created via the Firebase Console.

## Step 1: Create a User in Firebase Console

1.  **Navigate to Firebase Authentication:** Go to your Firebase Project Console and open the **Authentication** section from the sidebar.
2.  **Go to the 'Users' Tab:** Select the "Users" tab.
3.  **Create a New User:**
    *   Click the **"Add user"** button.
    *   Enter an email for the new admin (e.g., `admin@example.com`).
    *   Enter a secure password.
    *   Click **"Add user"**.

At this point, the user exists but does not have admin privileges yet.

## Step 2: Configure the Admin Script

To grant admin privileges, you need to run a secure script using the Firebase Admin SDK. This requires a service account key from your Firebase project.

1.  **Get Service Account Key:**
    *   Go to your Firebase Project Console.
    *   Click the gear icon next to "Project Overview" and go to **Project settings**.
    *   Navigate to the **Service accounts** tab.
    *   Click **Generate new private key** and save the downloaded JSON file. **Treat this file like a password; do not commit it to version control.**

2.  **Set Environment Variables:**
    Open your terminal and set the following environment variables. Replace the bracketed values with your actual file path and project ID.

    ```bash
    # For macOS/Linux
    export GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/serviceAccountKey.json"
    export FIREBASE_PROJECT_ID="your-project-id"

    # For Windows (PowerShell)
    # $env:GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/serviceAccountKey.json"
    # $env:FIREBASE_PROJECT_ID="your-project-id"
    ```

    **Note:** These variables are only set for your current terminal session. You'll need to set them again if you open a new terminal.

## Step 3: Run the Admin Script

With the environment variables set, you can now grant admin rights to the user you created.

1.  In the same terminal, run the following command:

    ```bash
    node src/lib/admin-scripts/set-admin-claim.js admin@example.com
    ```

2.  You should see a success message: `Success! Custom claim { admin: true } has been set for user: admin@example.com`.

## Step 4: Test Admin Access

1.  **Navigate to the Login Page:** Go to the `/login` page in your application directly via the URL.
2.  **Log in as Admin:**
    *   Log in with the credentials you created (`admin@example.com`).
    *   You should be redirected to the `/admin` page and see the Admin Dashboard.
3.  **Test a Failed Login (Optional):**
    *   Create another user in the Firebase Console (e.g., `user@example.com`) but **do not** run the admin script for them.
    *   Try to log in as `user@example.com`.
    *   The login should fail with a "Permission Denied" error, and the user should be immediately signed out.

Congratulations! You have successfully set up and verified the admin-only authentication flow.
