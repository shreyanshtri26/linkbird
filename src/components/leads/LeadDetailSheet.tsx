"use client";
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface LeadDetailSheetProps {
  id: string | null;
  onClose: () => void;
}

export default function LeadDetailSheet({ id, onClose }: LeadDetailSheetProps) {
  // In a real app, you would fetch the lead details using the id
  const lead = id ? {
    id,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    company: 'Acme Inc',
    status: 'contacted' as const,
    campaign: 'Summer Campaign 2023',
    lastContact: '2023-06-15',
    notes: 'Interested in our premium plan. Follow up next week.'
  } : null;

  if (!id || !lead) return null;

  return (
    <Dialog open={!!id} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Lead Details</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Name</h3>
              <p className="mt-1">{lead.name}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Email</h3>
              <p className="mt-1">{lead.email}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Phone</h3>
              <p className="mt-1">{lead.phone}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Company</h3>
              <p className="mt-1">{lead.company}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Status</h3>
              <p className="mt-1">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  lead.status === 'converted' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                  lead.status === 'responded' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                  lead.status === 'contacted' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-neutral-100 text-neutral-800 dark:bg-neutral-800/30 dark:text-neutral-400'
                }`}>
                  {lead.status}
                </span>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Campaign</h3>
              <p className="mt-1">{lead.campaign}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-neutral-500">Last Contact</h3>
              <p className="mt-1">{new Date(lead.lastContact).toLocaleDateString()}</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-neutral-500">Notes</h3>
            <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
              {lead.notes || 'No notes available.'}
            </p>
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button>
              Update Status
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}