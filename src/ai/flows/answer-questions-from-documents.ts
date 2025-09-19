'use server';
/**
 * @fileOverview This file defines a Genkit flow for answering questions based on local PDF documents.
 *
 * It allows users to ask questions about the content of PDF documents and receive accurate answers.
 * This file exports:
 * - `answerQuestionsFromDocuments`: The main function to call the flow.
 * - `AnswerQuestionsFromDocumentsInput`: The input type for the flow.
 * - `AnswerQuestionsFromDocumentsOutput`: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsFromDocumentsInputSchema = z.object({
  question: z.string().describe('The question to ask about the documents.'),
  documentDataUris: z
    .array(z.string())
    .describe(
      'An array of PDF documents, each as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});

export type AnswerQuestionsFromDocumentsInput = z.infer<
  typeof AnswerQuestionsFromDocumentsInputSchema
>;

const AnswerQuestionsFromDocumentsOutputSchema = z.object({
  answer: z.string().describe('The answer to the question based on the documents.'),
});

export type AnswerQuestionsFromDocumentsOutput = z.infer<
  typeof AnswerQuestionsFromDocumentsOutputSchema
>;

export async function answerQuestionsFromDocuments(
  input: AnswerQuestionsFromDocumentsInput
): Promise<AnswerQuestionsFromDocumentsOutput> {
  return answerQuestionsFromDocumentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsFromDocumentsPrompt',
  input: {schema: AnswerQuestionsFromDocumentsInputSchema},
  output: {schema: AnswerQuestionsFromDocumentsOutputSchema},
  prompt: `You are an expert in answering questions based on documents.

  You will be given a question and a set of documents.
  You will answer the question based on the information in the documents.
  If the answer is not in the documents, you will say that you cannot answer the question.

  Question: {{{question}}}

  Documents:
  {{#each documentDataUris}}
    Document {{@index}}: {{media url=this}}
  {{/each}}`,
});

const answerQuestionsFromDocumentsFlow = ai.defineFlow(
  {
    name: 'answerQuestionsFromDocumentsFlow',
    inputSchema: AnswerQuestionsFromDocumentsInputSchema,
    outputSchema: AnswerQuestionsFromDocumentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
