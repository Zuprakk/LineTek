
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

const db = admin.firestore();

/**
 * A Cloud Function that triggers when a quote request document is updated.
 *
 * It checks if the 'status' field has changed and sends an email to the user
 * for specific status updates ('clarification_needed', 'approved', 'rejected').
 * This function creates a document in the 'mail' collection, which is then
 * processed by the "Trigger Email" Firebase Extension.
 */
export const onQuoteStatusUpdate = functions.firestore
  .document("quotes/{quoteId}")
  .onUpdate(async (change, context) => {
    const beforeData = change.before.data();
    const afterData = change.after.data();

    // Exit if the status has not changed
    if (beforeData.status === afterData.status) {
      functions.logger.info(`Status for quote ${context.params.quoteId} unchanged. No email sent.`);
      return null;
    }

    const { status, contactInfo, projectDetails } = afterData;
    const { quoteId } = context.params;

    const notificationTriggers = ["clarification_needed", "approved", "rejected"];

    // Exit if the new status is not one that should trigger an email
    if (!notificationTriggers.includes(status)) {
      functions.logger.info(`Status changed to '${status}'. No email trigger configured for this status.`);
      return null;
    }

    // Prepare the data for the email template
    const templateData: { [key: string]: string } = {
      userName: contactInfo?.name || 'Valued Customer',
      service: projectDetails?.service || 'Your Project',
      quoteId: quoteId,
    };

    // Add the clarification message to the email data if the status requires it
    if (status === "clarification_needed" && afterData.clarificationMessage) {
      templateData.clarificationMessage = afterData.clarificationMessage;
    }
    
    if (!contactInfo?.email) {
        functions.logger.error(`No email found for quote ${quoteId}. Cannot send notification.`);
        return null;
    }

    const mail = {
      to: contactInfo.email,
      template: {
        name: status, // Use the status as the template name (e.g., 'approved.html')
        data: templateData,
      },
    };

    try {
      // Create a document in the 'mail' collection to trigger the email extension
      await db.collection("mail").add(mail);
      functions.logger.info(`Email trigger document created for quote ${quoteId} with status '${status}'.`);
    } catch (error) {
      functions.logger.error(`Failed to create email trigger document for quote ${quoteId}:`, error);
    }

    return null;
  });

