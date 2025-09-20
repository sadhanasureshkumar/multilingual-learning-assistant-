'use client';

import { useState, useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chat-message';
import { ChatInput } from './chat-input';
import type { Message } from '@/lib/types';
import { getResponse, getTranscription, getTranslation } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LoadingMessage } from './loading-message';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { MessageSquare } from 'lucide-react';
import { languageCodes } from '@/lib/languages';

interface ChatInterfaceProps {
  targetLanguage: string;
}

export function ChatInterface({ targetLanguage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'assistant',
      content: "Hello! I am a multilingual chatbot. How can I help you today?",
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
      }
    }
  }, [messages, isLoading]);

  const addMessage = (role: 'user' | 'assistant' | 'system', content: string) => {
    setMessages(prev => [...prev, { id: crypto.randomUUID(), role, content }]);
  };

  const handleSendMessage = async (text: string, documents: string[]) => {
    if (isLoading) return;
    addMessage('user', text);
    setIsLoading(true);

    const response = await getResponse(text, documents);
    
    setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  const handleSendAudio = async (audioDataUri: string) => {
    if (isLoading) return;
    setIsLoading(true);
    toast({
      title: "Transcribing audio...",
      description: "Please wait while we process your voice input.",
    });

    const transcription = await getTranscription(audioDataUri);
    if (transcription) {
      await handleSendMessage(transcription, []);
    } else {
      toast({
        variant: "destructive",
        title: "Transcription failed",
        description: "Could not transcribe the audio. Please try again.",
      });
    }
    setIsLoading(false);
  };
  
  const handleFileUpload = (fileName: string) => {
    const systemMessage = `File uploaded: "${fileName}". You can now ask questions about this document.`;
    setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'system', content: systemMessage }]);
    toast({
        title: "File ready",
        description: `"${fileName}" has been uploaded.`,
    });
  }

  const handleTranslate = async (id: string, text: string) => {
    const targetLanguageName = languageCodes.find(l => l.code === targetLanguage)?.name || 'the selected language';
    toast({
        title: "Translating...",
        description: `Translating message to ${targetLanguageName}.`,
    });
    // For simplicity, we'll assume the source is English if we can't detect it.
    // A more robust solution would involve a language detection step.
    const translatedText = await getTranslation(text, 'en', targetLanguage);
    setMessages(prev => 
        prev.map(msg => msg.id === id ? { ...msg, content: translatedText } : msg)
    );
  };


  return (
    <Card className="bg-card border-border h-full flex flex-col">
        <CardHeader className="flex flex-row items-center gap-2">
            <MessageSquare className="w-6 h-6" />
            <CardTitle className="text-xl">Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden p-0">
          <ScrollArea className="flex-1" ref={scrollAreaRef}>
              <div className="pr-4 pl-6">
                  {messages.map(m => (
                      m.role === 'system' ? (
                          <div key={m.id} className="text-center text-xs text-muted-foreground p-4">
                              {m.content}
                          </div>
                      ) : (
                          <ChatMessage key={m.id} message={m} onTranslate={handleTranslate} />
                      )
                  ))}
                  {isLoading && <LoadingMessage />}
              </div>
          </ScrollArea>
          <div className="p-6 pt-0">
              <ChatInput 
                  onSendMessage={handleSendMessage} 
                  onSendAudio={handleSendAudio}
                  onFileUpload={handleFileUpload}
                  isLoading={isLoading} 
              />
          </div>
        </CardContent>
    </Card>
  );
}
