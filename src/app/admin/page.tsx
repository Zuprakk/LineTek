'use client';

import { useEffect, useState, useMemo } from 'react';
import { useUser } from '@/context/UserProvider';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ShieldCheck, ShieldAlert, Trash2, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection } from '@/firebase/firestore/use-collection';
import { firestore } from '@/firebase';
import { collection, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { QuoteRequest } from '@/types/quote-request';
import { QuoteTable } from '@/components/admin/QuoteTable';
import { useQuoteStatus } from '@/hooks/use-quote-status';

export default function AdminPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const { isSubmitting, handleStatusChange, handleDeleteRequest, handleUpdateClarification } = useQuoteStatus();

  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<QuoteRequest | null>(null);
  const [requestToDelete, setRequestToDelete] = useState<string | null>(null);
  const [clarificationInput, setClarificationInput] = useState('');

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.push('/login');
      return;
    }

    user.getIdTokenResult().then((idTokenResult) => {
      const isAdminClaim = !!idTokenResult.claims.admin;
      setIsAdmin(isAdminClaim);
      if (!isAdminClaim) {
        router.push('/');
      }
    });
  }, [user, loading, router]);
  
  useEffect(() => {
    if (selectedRequest) {
      setClarificationInput(selectedRequest.clarificationMessage || '');
    }
  }, [selectedRequest]);

  const requestsQuery = useMemo(() => {
    if (isAdmin === null || !isAdmin) return null;
    return query(collection(firestore, 'quotes'), orderBy('createdAt', 'desc'));
  }, [isAdmin]);

  const { data: requests, loading: requestsLoading } = useCollection<QuoteRequest>(requestsQuery);
  
  const handleViewRequest = (request: QuoteRequest) => {
    setSelectedRequest(request);
  };

  const handleDeleteRequestWrapper = (requestId: string) => {
    setRequestToDelete(requestId);
  };

  if (loading || isAdmin === null) {
    return (
      <div className="container mx-auto py-10 px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-full mt-2" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="max-w-5xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isAdmin ? <ShieldCheck className="text-green-500" /> : <ShieldAlert className="text-red-500" />}
            Admin Dashboard
          </CardTitle>
          <CardDescription>
            {isAdmin ? 'Welcome, admin. You can manage all quote requests here.' : 'Access Denied.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isAdmin ? (
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Quote Requests</h3>
              <p className="text-muted-foreground mt-1 mb-4">
                New requests will appear here in real-time.
              </p>
              
              <QuoteTable 
                requests={requests || []} 
                loading={requestsLoading} 
                onStatusChange={handleStatusChange}
                onViewRequest={handleViewRequest}
                onDeleteRequest={handleDeleteRequestWrapper}
                isSubmitting={isSubmitting}
              />
            </div>
          ) : (
             <div>
              <p className="text-red-600">
                You do not have the necessary permissions to view this page.
              </p>
              <p className="mt-2 text-muted-foreground">
                Redirecting...
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Dialog open={!!selectedRequest} onOpenChange={(isOpen) => !isOpen && setSelectedRequest(null)}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>Request Details</DialogTitle>
            <DialogDescription>
              Full details of the project quote request.
            </DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <span className="text-right font-semibold text-muted-foreground">From</span>
                <span className="col-span-3">{selectedRequest.contactInfo?.name} ({selectedRequest.contactInfo?.email})</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <span className="text-right font-semibold text-muted-foreground">Company</span>
                <span className="col-span-3">{selectedRequest.contactInfo?.company || 'N/A'}</span>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <span className="text-right font-semibold text-muted-foreground">Service</span>
                <span className="col-span-3">{selectedRequest.projectDetails?.service}</span>
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <span className="text-right font-semibold text-muted-foreground pt-1">Description</span>
                <p className="col-span-3 text-sm bg-muted/50 p-3 rounded-md">{selectedRequest.projectDetails?.description}</p>
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <span className="text-right font-semibold text-muted-foreground pt-1">Files</span>
                <div className="col-span-3">
                  {selectedRequest.fileNames && selectedRequest.fileNames.length > 0 ? (
                    <ul className="space-y-2">
                      {selectedRequest.fileNames.map((file, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <FileText className="h-4 w-4 text-muted-foreground"/>
                          <span>{file}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-muted-foreground">No files attached.</p>
                  )}
                </div>
              </div>
               <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="clarification" className="text-right font-semibold text-muted-foreground pt-1">Clarification</Label>
                <div className='col-span-3 space-y-2'>
                  <Textarea
                    id="clarification"
                    placeholder="Enter a message for the client if more information is needed..."
                    value={clarificationInput}
                    onChange={(e) => setClarificationInput(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <Button size="sm" onClick={() => handleUpdateClarification(selectedRequest, clarificationInput)} disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : 'Save Message'}
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <span className="text-right font-semibold text-muted-foreground">Status</span>
                <div className="col-span-3">
                    <Badge variant={selectedRequest.status === 'approved' ? 'default' : selectedRequest.status === 'rejected' ? 'destructive' : selectedRequest.status === 'new' || selectedRequest.status === 'under_review' ? 'secondary' : 'outline'}>{selectedRequest.status}</Badge>
                </div>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <span className="text-right font-semibold text-muted-foreground">Submitted</span>
                <span className="col-span-3">
                    {selectedRequest.createdAt ? format(selectedRequest.createdAt.toDate(), 'PPP p') : 'N/A'}
                </span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setSelectedRequest(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!requestToDelete} onOpenChange={(isOpen) => !isOpen && setRequestToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the quote request from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setRequestToDelete(null)} disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                handleDeleteRequest(requestToDelete!);
                setRequestToDelete(null);
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}