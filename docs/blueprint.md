# **App Name**: Multilingual learning assistant

## Core Features:

- Voice Input Transcription: Transcribe voice input in Tamil or English using Whisper.cpp.
- Language Translation: Translate transcribed text between Tamil and English (and other languages in future) using Argos Translate.
- Document Question Answering: Use LangChain and FAISS to provide answers from local PDF documents relevant to education; the LLM will act as a tool, and use reasoning, to decide whether or not to look up facts in documents when answering user questions.
- LLM Response Generation: Generate educational content and answer questions using a local LLM (Mistral 7B) via Ollama or LM Studio, incorporating a system prompt to ensure responses are educational and appropriate.
- Multilingual Web UI: Display the transcribed text, translations, and LLM-generated responses in a clean, user-friendly web interface that supports both Tamil and English.
- Offline Availability: Ensure the entire application (transcription, translation, LLM) functions offline, without requiring an internet connection.
- Contextual Memory: Maintain context throughout the learning session using LangChain's memory capabilities, allowing for more natural and coherent interactions.

## Style Guidelines:

- Primary color: A warm, inviting yellow (#F4D03F) to evoke feelings of learning and growth.
- Background color: Light yellow (#FAF8EF) to create a soft and unobtrusive background.
- Accent color: A complementary orange (#F39C12) to highlight important elements and calls to action.
- Body and headline font: 'PT Sans', a humanist sans-serif offering a modern yet friendly and readable experience.
- Use clear and simple icons to represent different functions (translation, voice input, document Q&A) for ease of use.
- Employ a clean and intuitive layout, prioritizing readability and ease of navigation, especially for users in rural areas.
- Incorporate subtle animations for feedback, such as loading indicators during transcription or translation, to enhance user experience.