'use client';
import { ChatInterface } from '@/components/chat/chat-interface';
import { AppSidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import { PanelLeft } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [targetLanguage, setTargetLanguage] = useState<'en' | 'ta'>('en');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <TooltipProvider>
      <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-indigo-900 to-blue-900 text-foreground">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-white/10 bg-black/20 px-4 backdrop-blur-sm">
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!isSidebarOpen)}>
            <PanelLeft className="h-6 w-6" />
          </Button>
          <div className="flex items-center gap-4">
            <Button>Deploy</Button>
          </div>
        </header>

        <div className="flex flex-1">
          <AppSidebar
            isOpen={isSidebarOpen}
            targetLanguage={targetLanguage}
            onLanguageChange={setTargetLanguage}
          />
          <main className="flex-1 p-4 md:p-8">
            <div className="mx-auto max-w-6xl">
              <div className="mb-8">
                <h1 className="text-4xl font-bold tracking-tight">
                  LangChainEdu – Multilingual Offline Assistant
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Works fully offline using local models: GPT4All (LLM), Vosk (speech-to-text), and Argos Translate (translation).
                </p>
              </div>
              <ChatInterface targetLanguage={targetLanguage} />
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
