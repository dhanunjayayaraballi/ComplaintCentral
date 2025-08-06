'use client';
import {
  Activity,
  ArrowUpRight,
  AlertCircle,
  Clock,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ComplaintStatusBadge } from '@/components/complaint-status-badge';
import { useComplaints } from '@/hooks/use-complaints';
import { ComplaintResolutionChart } from '@/components/complaint-resolution-chart';
import type { Complaint } from '@/lib/types';

export default function DashboardPage() {
  const { complaints } = useComplaints();
  const recentComplaints = [...complaints].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  const totalComplaints = complaints.length;
  const pendingComplaints = complaints.filter(c => c.status === 'Pending').length;
  const resolvedComplaints = complaints.filter(c => c.status === 'Resolved').length;

  const getComplaintCountsByCategory = (complaintList: Complaint[]) => {
    const counts: { [key: string]: number } = {
        Academics: 0,
        Hostel: 0,
        Transport: 0,
        Other: 0,
    };
    for (const complaint of complaintList) {
        if (complaint.category in counts) {
            counts[complaint.category]++;
        }
    }
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
};

const chartData = getComplaintCountsByCategory(complaints);


  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Complaints
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalComplaints}</div>
            <p className="text-xs text-muted-foreground">
              All-time complaints received
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingComplaints}</div>
             <p className="text-xs text-muted-foreground">
              Awaiting action
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedComplaints}</div>
            <p className="text-xs text-muted-foreground">
              Successfully addressed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Avg. Resolution Time
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.8 Days</div>
            <p className="text-xs text-muted-foreground">
              (Static placeholder)
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Complaints</CardTitle>
              <CardDescription>
                A list of the most recent student complaints.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/complaints">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentComplaints.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell>
                       <Link href={`/complaints/${complaint.id}`} className="hover:underline">
                         <div className="font-medium">
                          {complaint.title}
                        </div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          by {complaint.student.name}
                        </div>
                       </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{complaint.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <ComplaintStatusBadge status={complaint.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Resolution Analytics</CardTitle>
            <CardDescription>
              An overview of complaints by category.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <ComplaintResolutionChart data={chartData} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
