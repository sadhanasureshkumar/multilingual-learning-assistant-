'use client';
import { Header } from '@/components/header';
import { ChatInterface } from '@/components/chat/chat-interface';
import { useState } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function Home() {
  const [targetLanguage, setTargetLanguage] = useState<'en' | 'ta'>('en');

  return (
    <TooltipProvider>
      <div className="flex flex-col min-h-screen bg-background">
        <Header targetLanguage={targetLanguage} onLanguageChange={setTargetLanguage} />
        <main className="flex-1">
          <ChatInterface targetLanguage={targetLanguage} />
        </main>
      </div>
    </TooltipProvider>
  );
}
