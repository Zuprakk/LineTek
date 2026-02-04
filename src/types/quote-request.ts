export type QuoteRequest = {
  id: string;
  contactInfo: {
    name: string;
    email: string;
    company?: string;
  };
  projectDetails: {
    service: string;
    description: string;
  };
  fileNames?: string[];
  status: 'new' | 'under_review' | 'clarification_needed' | 'approved' | 'rejected';
  createdAt: any; // Using 'any' temporarily since Timestamp causes import issues
  clarificationMessage?: string;
};