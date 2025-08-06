'use client';
import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Wand2, Paperclip, Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { categorizeComplaint } from '@/ai/flows/categorize-complaint';
import { Badge } from './ui/badge';
import { useComplaints } from '@/hooks/use-complaints';
import type { Complaint } from '@/lib/types';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  description: z.string().min(50, 'Description must be at least 50 characters long.'),
  category: z.enum(['Academics', 'Hostel', 'Transport', 'Other'], {
      required_error: "You need to select a complaint category.",
  }),
  attachment: z.any().optional(),
});

export function ComplaintSubmissionForm() {
  const { toast } = useToast();
  const { addComplaint } = useComplaints();
  const router = useRouter();
  const [isSuggesting, setIsSuggesting] = React.useState(false);
  const [suggestedCategories, setSuggestedCategories] = React.useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });
  
  const descriptionValue = form.watch('description');

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newComplaint: Complaint = {
      id: `COMP-${String(Date.now()).slice(-4)}`,
      ...values,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      student: { name: 'Current User', avatarUrl: 'https://placehold.co/32x32.png'},
      attachments: [], // file handling not implemented
    };
    
    addComplaint(newComplaint);

    toast({
      title: 'Complaint Submitted!',
      description: 'Your complaint has been received and is being reviewed.',
      variant: 'default',
    });
    form.reset();
    setSuggestedCategories([]);
    setIsSubmitting(false);

    router.push('/complaints');
  }

  const handleSuggestCategory = async () => {
    const description = form.getValues('description');
    if (!description || description.length < 20) {
      toast({
        title: 'Description too short',
        description: 'Please provide more details in the description before suggesting a category.',
        variant: 'destructive',
      });
      return;
    }
    setIsSuggesting(true);
    setSuggestedCategories([]);
    try {
      const result = await categorizeComplaint({ description });
      setSuggestedCategories(result.categorySuggestions);
    } catch (error) {
      console.error('AI category suggestion failed:', error);
      toast({
        title: 'AI Suggestion Failed',
        description: 'Could not get AI-powered suggestions. Please select a category manually.',
        variant: 'destructive',
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit a New Complaint</CardTitle>
        <CardDescription>
          Please provide all the necessary details. Your complaint will be reviewed by an administrator.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Complaint Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Leaky faucet in bathroom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>Detailed Description</FormLabel>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleSuggestCategory}
                      disabled={isSuggesting || !descriptionValue || descriptionValue.length < 20}
                    >
                      {isSuggesting ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <Wand2 className="mr-2 h-4 w-4" />
                      )}
                      Suggest Category
                    </Button>
                  </div>
                  <FormControl>
                    <Textarea
                      placeholder="Describe the issue in detail..."
                      className="min-h-[150px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {suggestedCategories.length > 0 && (
                <div className="space-y-2">
                    <FormLabel>Suggested Categories</FormLabel>
                    <div className="flex flex-wrap gap-2">
                        {suggestedCategories.map((cat) => (
                            <Badge 
                                key={cat} 
                                variant="outline"
                                className="cursor-pointer hover:bg-accent hover:text-accent-foreground"
                                onClick={() => form.setValue('category', cat as any, { shouldValidate: true })}
                            >
                                {cat}
                            </Badge>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Academics">Academics</SelectItem>
                          <SelectItem value="Hostel">Hostel</SelectItem>
                          <SelectItem value="Transport">Transport</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="attachment"
                  render={({ field }) => (
                    <FormItem>
                        <FormLabel>Attach Files (Optional)</FormLabel>
                        <FormControl>
                            <Input type="file" {...field} />
                        </FormControl>
                        <FormDescription>
                            You can attach documents or images (PDF, JPG, PNG).
                        </FormDescription>
                    </FormItem>
                  )}
                />
            </div>

            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Submit Complaint
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
