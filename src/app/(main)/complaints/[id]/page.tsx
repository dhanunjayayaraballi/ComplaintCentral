'use client';

import * as React from 'react';
import { notFound, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Paperclip,
  User,
  MessageSquare,
  Send,
  Loader2,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ComplaintStatusBadge } from '@/components/complaint-status-badge';
import { ComplaintCategoryIcon } from '@/components/complaint-category-icon';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useComplaints } from '@/hooks/use-complaints';
import { format, parseISO } from 'date-fns';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export default function ComplaintDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { complaints, updateComplaint } = useComplaints();
  const router = useRouter();
  const { toast } = useToast();
  const [response, setResponse] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const complaint = complaints.find((c) => c.id === params.id);

  if (!complaint) {
    // This could be a loading state in a real app
    // For now, if it's not in our static list, it's a 404
    return notFound();
  }

  const handlePostResponse = async () => {
    if (!response.trim() || !complaint.assignee) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    updateComplaint(complaint.id, {
        ...complaint,
        response: response,
        status: 'Resolved'
    });

    toast({
        title: 'Response Posted',
        description: 'The complaint has been marked as resolved.'
    });

    setResponse('');
    setIsSubmitting(false);

    router.push('/complaints');
  };

  return (
    <div className="grid gap-8">
      <div>
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/complaints">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Complaints
          </Link>
        </Button>
        <Card>
          <CardHeader className="flex flex-row items-start gap-4">
            <ComplaintCategoryIcon
              category={complaint.category}
              className="h-8 w-8 text-muted-foreground mt-1"
            />
            <div className="flex-1">
              <CardTitle className="text-2xl">{complaint.title}</CardTitle>
              <CardDescription>
                Submitted on{' '}
                {format(parseISO(complaint.createdAt), 'MMMM d, yyyy, h:mm a')}
              </CardDescription>
            </div>
            <ComplaintStatusBadge status={complaint.status} />
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {complaint.description}
                  </p>
                </div>
                {complaint.attachments.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Attachments</h3>
                    <div className="flex flex-col gap-2">
                      {complaint.attachments.map((file, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="justify-start"
                          asChild
                        >
                          <a href={file.url} download={file.name}>
                            <Paperclip className="h-4 w-4 mr-2" />
                            {file.name}
                          </a>
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      Student Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage
                        src={complaint.student.avatarUrl}
                        alt={complaint.student.name}
                      />
                      <AvatarFallback>
                        {complaint.student.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{complaint.student.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Student ID: 12345
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      Assigned To
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {complaint.assignee ? (
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage
                            src={complaint.assignee.avatarUrl}
                            alt={complaint.assignee.name}
                          />
                          <AvatarFallback>
                            {complaint.assignee.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">
                            {complaint.assignee.name}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Not yet assigned.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="h-5 w-5 mr-2" />
            Resolution Thread
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {complaint.response && (
            <div className="flex gap-4">
              <Avatar>
                <AvatarImage src={complaint.assignee?.avatarUrl} />
                <AvatarFallback>
                  {complaint.assignee?.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 bg-muted p-4 rounded-lg">
                <p className="font-semibold">{complaint.assignee?.name}</p>
                <p className="text-sm text-muted-foreground">
                  {complaint.response}
                </p>
              </div>
            </div>
          )}
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage
                src={complaint.assignee?.avatarUrl}
                alt={complaint.assignee?.name}
              />
              <AvatarFallback>
                {complaint.assignee?.name.charAt(0) || 'A'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                placeholder={
                  complaint.assignee
                    ? 'Type your response...'
                    : 'Assign the complaint before responding.'
                }
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                disabled={!complaint.assignee || isSubmitting}
              />
              <Button
                className="mt-2"
                onClick={handlePostResponse}
                disabled={!response.trim() || !complaint.assignee || isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 mr-2" />
                )}
                Post Response
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
