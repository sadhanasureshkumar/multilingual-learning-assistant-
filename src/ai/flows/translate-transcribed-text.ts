// This is a server-side file.
'use server';

/**
 * @fileOverview Translates transcribed text between supported languages.
 *
 * - translateText - A function that translates the input text.
 * - TranslateTextOutput - The output type for the translateText function.
 * - TranslateTextInput - The input type for the translateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  sourceLanguage: z.string().describe('The source language of the text (e.g., "en", "hi").'),
  targetLanguage: z.string().describe('The target language for the translation (e.g., "ta", "bn").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;

export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}

const translateTextPrompt = ai.definePrompt({
  name: 'translateTextPrompt',
  input: { schema: TranslateTextInputSchema },
  output: { schema: TranslateTextOutputSchema },
  prompt: `Translate the following text from source language '{{sourceLanguage}}' to target language '{{targetLanguage}}'. Only provide the translated text as the output.\n\nText: {{text}}`,
});

const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async input => {
    const { output } = await translateTextPrompt(input);
    return output!;
  }
);
