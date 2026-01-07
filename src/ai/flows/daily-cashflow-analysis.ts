'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing daily branch cashflow based on user questions.
 *
 * - analyzeDailyCashflow - A function that takes a question about daily cashflow and returns an answer.
 * - DailyCashflowInput - The input type for the analyzeDailyCashflow function.
 * - DailyCashflowOutput - The return type for the analyzeDailyCashflow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyCashflowInputSchema = z.object({
  question: z.string().describe('A question about the daily branch cashflow.'),
});
export type DailyCashflowInput = z.infer<typeof DailyCashflowInputSchema>;

const DailyCashflowOutputSchema = z.object({
  answer: z.string().describe('The answer to the question about the daily branch cashflow.'),
});
export type DailyCashflowOutput = z.infer<typeof DailyCashflowOutputSchema>;

export async function analyzeDailyCashflow(input: DailyCashflowInput): Promise<DailyCashflowOutput> {
  return analyzeDailyCashflowFlow(input);
}

const analyzeDailyCashflowPrompt = ai.definePrompt({
  name: 'analyzeDailyCashflowPrompt',
  input: {schema: DailyCashflowInputSchema},
  output: {schema: DailyCashflowOutputSchema},
  prompt: `You are a financial analyst specializing in daily branch cashflow analysis. Answer the following question about the daily branch cashflow: {{{question}}}`,
});

const analyzeDailyCashflowFlow = ai.defineFlow(
  {
    name: 'analyzeDailyCashflowFlow',
    inputSchema: DailyCashflowInputSchema,
    outputSchema: DailyCashflowOutputSchema,
  },
  async input => {
    const {output} = await analyzeDailyCashflowPrompt(input);
    return output!;
  }
);
