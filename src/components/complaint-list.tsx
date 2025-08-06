'use client';

import * as React from 'react';
import {
  File,
  ListFilter,
  MoreHorizontal,
  PlusCircle,
  Search,
  User,
} from 'lucide-react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockComplaints } from '@/lib/mock-data';
import type { Complaint } from '@/lib/types';
import { ComplaintStatusBadge } from './complaint-status-badge';
import { format, parseISO } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ComplaintCategoryIcon } from './complaint-category-icon';
import { AssignComplaintDialog } from './assign-complaint-dialog';

function ComplaintTable({
  complaints,
  onStatusChange,
  onAssign,
}: {
  complaints: Complaint[];
  onStatusChange: (complaintId: string, status: Complaint['status']) => void;
  onAssign: (complaintId: string, assignee: Complaint['assignee']) => void;
}) {
  const [assignDialogOpen, setAssignDialogOpen] = React.useState(false);
  const [selectedComplaint, setSelectedComplaint] = React.useState<Complaint | null>(null);

  const handleAssignClick = (complaint: Complaint) => {
    setSelectedComplaint(complaint);
    setAssignDialogOpen(true);
  };

  const handleAssign = (assignee: Complaint['assignee']) => {
    if (selectedComplaint) {
      onAssign(selectedComplaint.id, assignee);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Complaints</CardTitle>
          <CardDescription>
            Manage student complaints and track their resolution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Category</span>
                </TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assignee</TableHead>
                <TableHead className="hidden md:table-cell">Student</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="hidden sm:table-cell">
                    <ComplaintCategoryIcon
                      category={complaint.category}
                      className="h-6 w-6 text-muted-foreground"
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="truncate w-40 md:w-full">
                      {complaint.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {complaint.id}
                    </div>
                  </TableCell>
                  <TableCell>
                    <ComplaintStatusBadge status={complaint.status} />
                  </TableCell>
                  <TableCell>
                    {complaint.assignee ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage
                            src={complaint.assignee.avatarUrl}
                            alt={complaint.assignee.name}
                          />
                          <AvatarFallback>
                            {complaint.assignee.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs">{complaint.assignee.name}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">Unassigned</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage
                          src={complaint.student.avatarUrl}
                          alt={complaint.student.name}
                        />
                        <AvatarFallback>
                          {complaint.student.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{complaint.student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(parseISO(complaint.createdAt), 'MMM d, yyyy')}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                           <Link href={`/complaints/${complaint.id}`}>View Details</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAssignClick(complaint)}>
                          Assign
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                        <DropdownMenuItem
                          onClick={() =>
                            onStatusChange(complaint.id, 'In Progress')
                          }
                        >
                          Mark as In Progress
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onStatusChange(complaint.id, 'Resolved')}
                        >
                          Mark as Resolved
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{complaints.length}</strong> of{' '}
            <strong>{complaints.length}</strong> complaints
          </div>
        </CardFooter>
      </Card>
      {selectedComplaint && (
          <AssignComplaintDialog
            open={assignDialogOpen}
            onOpenChange={setAssignDialogOpen}
            complaint={selectedComplaint}
            onAssign={handleAssign}
          />
      )}
    </>
  );
}

export function ComplaintList() {
  const [complaints, setComplaints] =
    React.useState<Complaint[]>(mockComplaints);

  const handleStatusChange = (
    complaintId: string,
    newStatus: Complaint['status']
  ) => {
    setComplaints((prevComplaints) =>
      prevComplaints.map((complaint) =>
        complaint.id === complaintId
          ? { ...complaint, status: newStatus }
          : complaint
      )
    );
  };
  
  const handleAssign = (complaintId: string, assignee: Complaint['assignee']) => {
    setComplaints((prevComplaints) =>
      prevComplaints.map((complaint) =>
        complaint.id === complaintId ? { ...complaint, assignee } : complaint
      )
    );
  };

  const filteredComplaints = (status: Complaint['status'] | 'all') => {
    if (status === 'all') return complaints;
    return complaints.filter((c) => c.status === status);
  };

  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1">
                <ListFilter className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked>
                Category
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Student</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="sm" variant="outline" className="h-8 gap-1">
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
        </div>
      </div>
      <TabsContent value="all">
        <ComplaintTable
          complaints={filteredComplaints('all')}
          onStatusChange={handleStatusChange}
          onAssign={handleAssign}
        />
      </TabsContent>
      <TabsContent value="pending">
        <ComplaintTable
          complaints={filteredComplaints('Pending')}
          onStatusChange={handleStatusChange}
          onAssign={handleAssign}
        />
      </TabsContent>
      <TabsContent value="in-progress">
        <ComplaintTable
          complaints={filteredComplaints('In Progress')}
          onStatusChange={handleStatusChange}
          onAssign={handleAssign}
        />
      </TabsContent>
      <TabsContent value="resolved">
        <ComplaintTable
          complaints={filteredComplaints('Resolved')}
          onStatusChange={handleStatusChange}
          onAssign={handleAssign}
        />
      </TabsContent>
    </Tabs>
  );
}
