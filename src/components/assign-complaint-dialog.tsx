'use client';
import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Button } from './ui/button';
import type { Complaint } from '@/lib/types';
import { mockStaff } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

type AssignComplaintDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  complaint: Complaint;
  onAssign: (assignee: Complaint['assignee']) => void;
};

export function AssignComplaintDialog({
  open,
  onOpenChange,
  complaint,
  onAssign,
}: AssignComplaintDialogProps) {
  const [selectedStaff, setSelectedStaff] = React.useState<
    Complaint['assignee'] | null
  >(complaint.assignee || null);

  const handleAssign = () => {
    if (selectedStaff) {
      onAssign(selectedStaff);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Complaint</DialogTitle>
          <DialogDescription>
            Assign "{complaint.title}" to a staff member for resolution.
          </DialogDescription>
        </DialogHeader>
        <Command>
          <CommandInput placeholder="Filter staff..." />
          <CommandList>
            <CommandEmpty>No staff found.</CommandEmpty>
            <CommandGroup>
              {mockStaff.map((staff) => (
                <CommandItem
                  key={staff.id}
                  value={staff.name}
                  onSelect={() => {
                    setSelectedStaff({
                      name: staff.name,
                      avatarUrl: staff.avatarUrl,
                    });
                  }}
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={staff.avatarUrl} alt={staff.name} />
                      <AvatarFallback>{staff.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{staff.name}</span>
                  </div>
                  {selectedStaff?.name === staff.name && <Check className={cn('h-4 w-4')} />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleAssign} disabled={!selectedStaff}>
            Assign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
