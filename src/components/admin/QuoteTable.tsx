'use client';

import { QuoteRequest } from '@/types/quote-request';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type QuoteTableProps = {
  requests: QuoteRequest[];
  loading: boolean;
  onStatusChange: (requestId: string, newStatus: QuoteRequest['status']) => void;
  onViewRequest: (request: QuoteRequest) => void;
  onDeleteRequest: (requestId: string) => void;
  isSubmitting: boolean;
};

export function QuoteTable({ 
  requests, 
  loading, 
  onStatusChange, 
  onViewRequest, 
  onDeleteRequest, 
  isSubmitting 
}: QuoteTableProps) {
  const getStatusBadgeVariant = (status: QuoteRequest['status']) => {
    switch (status) {
      case 'approved':
        return 'default';
      case 'rejected':
        return 'destructive';
      case 'new':
      case 'under_review':
        return 'secondary';
      case 'clarification_needed':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 rounded-md border p-4">
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  if (!requests || requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-md border border-dashed py-12 text-center">
        <p className="text-muted-foreground">No quote requests have been submitted yet.</p>
      </div>
    );
  }

  return (
    <Card className="mt-4">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Files</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map(req => (
              <TableRow key={req.id}>
                <TableCell className="font-medium">{req.contactInfo?.name || 'N/A'}</TableCell>
                <TableCell>{req.projectDetails?.service || 'N/A'}</TableCell>
                <TableCell className="text-center">{req.fileNames?.length || 0}</TableCell>
                <TableCell>
                  {req.createdAt ? format(req.createdAt.toDate(), 'PPP') : 'N/A'}
                </TableCell>
                <TableCell>
                  <Select
                    value={req.status}
                    onValueChange={(newStatus: QuoteRequest['status']) => onStatusChange(req.id, newStatus)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="w-[180px] focus:ring-0">
                      <SelectValue placeholder="Set status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="under_review">Under Review</SelectItem>
                      <SelectItem value="clarification_needed">Clarification Needed</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => onViewRequest(req)}>
                      View
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={() => onDeleteRequest(req.id)} 
                      disabled={isSubmitting}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}