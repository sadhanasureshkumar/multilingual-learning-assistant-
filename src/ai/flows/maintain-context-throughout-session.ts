'use server';
/**
 * @fileOverview Maintains context throughout a learning session.
 *
 * This file exports:
 * - `maintainContextThroughoutSession`: An async function that maintains context throughout a learning session.
 * - `MaintainContextThroughoutSessionInput`: The input type for the `maintainContextThroughoutSession` function.
 * - `MaintainContextThroughoutSessionOutput`: The output type for the `maintainContextThroughoutSession` function.
 */

import {ai} from '@/ai/genkit';
import {run, state} from 'genkit';
import {z} from 'genkit';

const MaintainContextThroughoutSessionInputSchema = z.object({
  userInput: z.string().describe('The user input for the learning session.'),
});
export type MaintainContextThroughoutSessionInput = z.infer<typeof MaintainContextThroughoutSessionInputSchema>;

const MaintainContextThroughoutSessionOutputSchema = z.object({
  llmResponse: z.string().describe('The LLM generated response incorporating context from the session.'),
});
export type MaintainContextThroughoutSessionOutput = z.infer<typeof MaintainContextThroughoutSessionOutputSchema>;

export async function maintainContextThroughoutSession(input: MaintainContextThroughoutSessionInput): Promise<MaintainContextThroughoutSessionOutput> {
  return maintainContextThroughoutSessionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'maintainContextThroughoutSessionPrompt',
  input: {
    schema: z.object({
      userInput: z.string(),
      history: z.array(z.string()),
    }),
  },
  output: {
    schema: MaintainContextThroughoutSessionOutputSchema,
  },
  prompt: `You are a helpful learning assistant, maintaining context throughout the session to provide coherent and natural responses.

Previous conversation history:
{{#each history}}
- {{{this}}}
{{/each}}

User Input: {{{userInput}}}

Response:`,
});

const maintainContextThroughoutSessionFlow = ai.defineFlow(
  {
    name: 'maintainContextThroughoutSessionFlow',
    inputSchema: MaintainContextThroughoutSessionInputSchema,
    outputSchema: MaintainContextThroughoutSessionOutputSchema,
  },
  async (input, streamingCallback) => {
    return run('maintain-context', async () => {
      const history = await state.get('history', []);
      const {output} = await prompt({
        userInput: input.userInput,
        history,
      });

      history.push(`User: ${input.userInput}`);
      history.push(`AI: ${output!.llmResponse}`);
      await state.set('history', history);

      return output!;
    });
  }
);
