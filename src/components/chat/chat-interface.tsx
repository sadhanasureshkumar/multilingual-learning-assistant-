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

interface ChatInterfaceProps {
  targetLanguage: 'en' | 'ta';
}

export function ChatInterface({ targetLanguage }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'assistant',
      content: "Hello! I'm your offline study buddy. Ask me anything.",
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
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
    toast({
        title: "Translating...",
        description: `Translating message to ${targetLanguage === 'en' ? 'English' : 'Tamil'}.`,
    });
    const translatedText = await getTranslation(text, targetLanguage);
    setMessages(prev => 
        prev.map(msg => msg.id === id ? { ...msg, content: translatedText } : msg)
    );
  };


  return (
    <Card className="bg-black/20 border-white/10">
        <CardHeader className="flex flex-row items-center gap-2">
            <MessageSquare className="w-6 h-6" />
            <CardTitle className="text-xl">Chat</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col h-[50vh]">
            <ScrollArea className="flex-1" ref={scrollAreaRef}>
                <div className="pr-4">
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
            <div className="pt-4">
                <ChatInput 
                    onSendMessage={handleSendMessage} 
                    onSendAudio={handleSendAudio}
                    onFileUpload={handleFileUpload}
                    isLoading={isLoading} 
                />
            </div>
            </div>
      </CardContent>
    </Card>
  );
}
