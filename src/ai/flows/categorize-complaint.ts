'use server';

/**
 * @fileOverview AI-powered complaint categorization flow.
 *
 * - categorizeComplaint - A function that suggests complaint categories based on the description.
 * - CategorizeComplaintInput - The input type for the categorizeComplaint function.
 * - CategorizeComplaintOutput - The return type for the categorizeComplaint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeComplaintInputSchema = z.object({
  description: z
    .string()
    .describe('The description of the complaint provided by the student.'),
});
export type CategorizeComplaintInput = z.infer<typeof CategorizeComplaintInputSchema>;

const CategorizeComplaintOutputSchema = z.object({
  categorySuggestions: z
    .array(z.string())
    .describe('An array of suggested categories for the complaint.'),
});
export type CategorizeComplaintOutput = z.infer<typeof CategorizeComplaintOutputSchema>;

export async function categorizeComplaint(input: CategorizeComplaintInput): Promise<CategorizeComplaintOutput> {
  return categorizeComplaintFlow(input);
}

const categorizeComplaintPrompt = ai.definePrompt({
  name: 'categorizeComplaintPrompt',
  input: {schema: CategorizeComplaintInputSchema},
  output: {schema: CategorizeComplaintOutputSchema},
  prompt: `You are an AI assistant helping students categorize their complaints.

  Based on the following complaint description, suggest a few relevant categories.

  Description: {{{description}}}

  Please provide the categories as a JSON array of strings.
  `,
});

const categorizeComplaintFlow = ai.defineFlow(
  {
    name: 'categorizeComplaintFlow',
    inputSchema: CategorizeComplaintInputSchema,
    outputSchema: CategorizeComplaintOutputSchema,
  },
  async input => {
    const {output} = await categorizeComplaintPrompt(input);
    return output!;
  }
);
