'use client';

import * as React from 'react';
import {
  File,
  ListFilter,
  MoreHorizontal,
  Search,
  X,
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
import { useComplaints } from '@/hooks/use-complaints';
import type { Complaint } from '@/lib/types';
import { ComplaintStatusBadge } from './complaint-status-badge';
import { format, parseISO } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ComplaintCategoryIcon } from './complaint-category-icon';
import { AssignComplaintDialog } from './assign-complaint-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

type FilterType = 'category' | 'student' | null;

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
  const [selectedComplaint, setSelectedComplaint] =
    React.useState<Complaint | null>(null);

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
              {complaints.length > 0 ? (
                complaints.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell className="hidden sm:table-cell">
                      <ComplaintCategoryIcon
                        category={complaint.category}
                        className="h-6 w-6 text-muted-foreground"
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="truncate w-40 md:w-auto">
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
                          <span className="text-xs">
                            {complaint.assignee.name}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Unassigned
                        </span>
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
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem asChild>
                            <Link href={`/complaints/${complaint.id}`}>
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleAssignClick(complaint)}
                          >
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
                            onClick={() =>
                              onStatusChange(complaint.id, 'Resolved')
                            }
                          >
                            Mark as Resolved
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No complaints found.
                  </TableCell>
                </TableRow>
              )}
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
  const { complaints, updateComplaint } = useComplaints();
  const [activeTab, setActiveTab] = React.useState<string>('all');
  const [filterType, setFilterType] = React.useState<FilterType>(null);
  const [filterValue, setFilterValue] = React.useState<string>('');

  const handleStatusChange = (
    complaintId: string,
    newStatus: Complaint['status']
  ) => {
    updateComplaint(complaintId, { status: newStatus });
  };

  const handleAssign = (
    complaintId: string,
    assignee: Complaint['assignee']
  ) => {
     updateComplaint(complaintId, { assignee: assignee });
  };

  const handleFilterTypeChange = (type: FilterType) => {
    if (filterType === type) {
      setFilterType(null);
      setFilterValue('');
    } else {
      setFilterType(type);
      setFilterValue('');
    }
  };

  const clearFilter = () => {
    setFilterType(null);
    setFilterValue('');
  };

  const filteredComplaints = React.useMemo(() => {
    let filtered = [...complaints];

    // Filter by status tab
    if (activeTab !== 'all') {
      const statusMap = {
        pending: 'Pending',
        'in-progress': 'In Progress',
        resolved: 'Resolved',
      };
      filtered = filtered.filter(
        (c) => c.status === statusMap[activeTab as keyof typeof statusMap]
      );
    }

    // Filter by type and value
    if (filterType && filterValue) {
      if (filterType === 'category') {
        filtered = filtered.filter((c) => c.category === filterValue);
      } else if (filterType === 'student') {
        filtered = filtered.filter((c) =>
          c.student.name.toLowerCase().includes(filterValue.toLowerCase())
        );
      }
    }

    return filtered;
  }, [complaints, activeTab, filterType, filterValue]);

  const exportToCsv = () => {
    const headers = [
      'ID',
      'Title',
      'Description',
      'Category',
      'Status',
      'Student',
      'Assignee',
      'Created At',
      'Response',
    ];
    const rows = filteredComplaints.map((c) => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      `"${c.description.replace(/"/g, '""')}"`,
      c.category,
      c.status,
      c.student.name,
      c.assignee?.name || 'N/A',
      format(parseISO(c.createdAt), 'yyyy-MM-dd HH:mm:ss'),
      `"${(c.response || 'N/A').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'complaints.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const allCategories = Array.from(new Set(complaints.map(c => c.category)));


  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <div className="flex items-center gap-4">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
          {filterType === 'category' && (
            <div className="relative">
              <Select onValueChange={setFilterValue} value={filterValue}>
                <SelectTrigger className="h-8 w-[150px]">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {allCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          {filterType === 'student' && (
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Student name..."
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                className="h-8 w-[150px] pl-8"
              />
            </div>
          )}
           {filterType && (
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={clearFilter}>
              <X className="h-4 w-4" />
            </Button>
           )}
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
              <DropdownMenuCheckboxItem
                checked={filterType === 'category'}
                onSelect={() => handleFilterTypeChange('category')}
              >
                Category
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={filterType === 'student'}
                onSelect={() => handleFilterTypeChange('student')}
              >
                Student
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            size="sm"
            variant="outline"
            className="h-8 gap-1"
            onClick={exportToCsv}
          >
            <File className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Export
            </span>
          </Button>
        </div>
      </div>
        <TabsContent value="all" className="mt-4">
             <ComplaintTable
                complaints={filteredComplaints}
                onStatusChange={handleStatusChange}
                onAssign={handleAssign}
            />
        </TabsContent>
        <TabsContent value="pending" className="mt-4">
             <ComplaintTable
                complaints={filteredComplaints}
                onStatusChange={handleStatusChange}
                onAssign={handleAssign}
            />
        </TabsContent>
        <TabsContent value="in-progress" className="mt-4">
             <ComplaintTable
                complaints={filteredComplaints}
                onStatusChange={handleStatusChange}
                onAssign={handleAssign}
            />
        </TabsContent>
        <TabsContent value="resolved" className="mt-4">
             <ComplaintTable
                complaints={filteredComplaints}
                onStatusChange={handleStatusChange}
                onAssign={handleAssign}
            />
        </TabsContent>
    </Tabs>
  );
}
