import { useState } from 'react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { firestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { QuoteRequest } from '@/types/quote-request';

type UseQuoteStatusReturn = {
  isSubmitting: boolean;
  handleStatusChange: (requestId: string, newStatus: QuoteRequest['status']) => void;
  handleDeleteRequest: (requestId: string) => void;
  handleUpdateClarification: (request: QuoteRequest, clarificationMessage: string) => void;
};

export function useQuoteStatus(): UseQuoteStatusReturn {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStatusChange = async (requestId: string, newStatus: QuoteRequest['status']) => {
    setIsSubmitting(true);
    try {
      const requestRef = doc(firestore, 'quotes', requestId);
      await updateDoc(requestRef, { status: newStatus });
      toast({
        title: 'Success',
        description: 'Quote status updated successfully.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update status. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRequest = async (requestId: string) => {
    setIsSubmitting(true);
    try {
      await deleteDoc(doc(firestore, 'quotes', requestId));
      toast({
        title: 'Success',
        description: 'Quote request has been deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete request. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateClarification = async (request: QuoteRequest, clarificationMessage: string) => {
    setIsSubmitting(true);
    try {
      const requestRef = doc(firestore, 'quotes', request.id);
      await updateDoc(requestRef, { clarificationMessage });

      toast({
        title: 'Success',
        description: 'Clarification message updated.',
      });
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    handleStatusChange,
    handleDeleteRequest,
    handleUpdateClarification
  };
}