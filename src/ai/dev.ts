import { config } from 'dotenv';
config();

import '@/ai/flows/transcribe-voice-input.ts';
import '@/ai/flows/maintain-context-throughout-session.ts';
import '@/ai/flows/translate-transcribed-text.ts';
import '@/ai/flows/answer-questions-from-documents.ts';
import '@/ai/flows/generate-educational-content.ts';