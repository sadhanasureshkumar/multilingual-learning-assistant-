'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating educational content and answering questions.
 *
 * The flow uses a local LLM to ensure responses are educational and appropriate.
 *
 * @exports {
 *   generateEducationalContent,
 *   GenerateEducationalContentInput,
 *   GenerateEducationalContentOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEducationalContentInputSchema = z.object({
  query: z.string().describe('The question or topic for which educational content is needed.'),
  context: z
    .string()
    .optional()
    .describe('Optional context to help refine the educational content.'),
});

export type GenerateEducationalContentInput = z.infer<typeof GenerateEducationalContentInputSchema>;

const GenerateEducationalContentOutputSchema = z.object({
  content: z.string().describe('The generated educational content.'),
});

export type GenerateEducationalContentOutput = z.infer<typeof GenerateEducationalContentOutputSchema>;

export async function generateEducationalContent(
  input: GenerateEducationalContentInput
): Promise<GenerateEducationalContentOutput> {
  return generateEducationalContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEducationalContentPrompt',
  input: {schema: GenerateEducationalContentInputSchema},
  output: {schema: GenerateEducationalContentOutputSchema},
  prompt: `You are an educational assistant. Your goal is to provide helpful and informative content based on the user's query. Ensure that the content is accurate, appropriate, and easy to understand.

Context: {{{context}}}

Query: {{{query}}}

Response:`,
});

const generateEducationalContentFlow = ai.defineFlow(
  {
    name: 'generateEducationalContentFlow',
    inputSchema: GenerateEducationalContentInputSchema,
    outputSchema: GenerateEducationalContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
