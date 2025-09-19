'use server';

import { maintainContextThroughoutSession } from '@/ai/flows/maintain-context-throughout-session';
import { transcribeVoiceInput } from '@/ai/flows/transcribe-voice-input';
import { answerQuestionsFromDocuments } from '@/ai/flows/answer-questions-from-documents';
import { translateText } from '@/ai/flows/translate-transcribed-text';

export async function getResponse(userInput: string, documentDataUris: string[]) {
  try {
    if (documentDataUris.length > 0) {
      const result = await answerQuestionsFromDocuments({
        question: userInput,
        documentDataUris,
      });
      return result.answer;
    } else {
      const result = await maintainContextThroughoutSession({ userInput });
      return result.llmResponse;
    }
  } catch (error) {
    console.error("Error getting AI response:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
}

export async function getTranscription(audioDataUri: string) {
  try {
    const result = await transcribeVoiceInput({ audioDataUri });
    return result.transcription;
  } catch (error) {
    console.error("Error getting transcription:", error);
    return "";
  }
}

export async function getTranslation(text: string, targetLanguage: 'en' | 'ta') {
  try {
    // A simple way to detect source language. This is not perfect.
    const isLikelyTamil = /[\u0B80-\u0BFF]/.test(text);
    const sourceLanguage = isLikelyTamil ? 'ta' : 'en';

    // Avoid translating to the same language
    if (sourceLanguage === targetLanguage) return text;

    const result = await translateText({
        text,
        sourceLanguage,
        targetLanguage,
    });
    return result.translatedText;
  } catch (error) {
    console.error("Error getting translation:", error);
    return text; // Return original text on error
  }
}
