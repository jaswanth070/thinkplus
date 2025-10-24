'use server';

/**
 * @fileOverview A doubt clearance chatbot for students.
 *
 * - doubtClearanceChatbot - A function that handles the doubt clearance process.
 * - DoubtClearanceChatbotInput - The input type for the doubtClearanceChatbot function.
 * - DoubtClearanceChatbotOutput - The return type for the doubtClearanceChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoubtClearanceChatbotInputSchema = z.object({
  question: z.string().describe('The question from the student.'),
});
export type DoubtClearanceChatbotInput = z.infer<typeof DoubtClearanceChatbotInputSchema>;

const DoubtClearanceChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the student\'s question.'),
});
export type DoubtClearanceChatbotOutput = z.infer<typeof DoubtClearanceChatbotOutputSchema>;

export async function doubtClearanceChatbot(input: DoubtClearanceChatbotInput): Promise<DoubtClearanceChatbotOutput> {
  return doubtClearanceChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'doubtClearanceChatbotPrompt',
  input: {schema: DoubtClearanceChatbotInputSchema},
  output: {schema: DoubtClearanceChatbotOutputSchema},
  prompt: `You are a helpful chatbot that answers student questions about the course material.\n\nQuestion: {{{question}}}`,
});

const doubtClearanceChatbotFlow = ai.defineFlow(
  {
    name: 'doubtClearanceChatbotFlow',
    inputSchema: DoubtClearanceChatbotInputSchema,
    outputSchema: DoubtClearanceChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
