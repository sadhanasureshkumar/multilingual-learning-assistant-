'use client';
import { ChatInterface } from '@/components/chat/chat-interface';
import { AppSidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { TooltipProvider } from '@/components/ui/tooltip';
import { BrainCircuit, PanelLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function ChatPage() {
  const [targetLanguage, setTargetLanguage] = useState<'en' | 'ta'>('en');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <TooltipProvider>
      <div className="relative flex min-h-screen flex-col bg-background text-foreground">
        <div className="flex flex-1">
          <AppSidebar
            isOpen={isSidebarOpen}
            targetLanguage={targetLanguage}
            onLanguageChange={setTargetLanguage}
          />
          <main className="flex-1 flex flex-col">
             <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!isSidebarOpen)}>
                        <PanelLeft className="h-6 w-6" />
                    </Button>
                     <Link href="/" className="flex items-center gap-2 font-semibold">
                        <BrainCircuit className="h-6 w-6 text-primary" />
                        <span>Study Copilot</span>
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Button asChild>
                        <Link href="/">Dashboard</Link>
                    </Button>
                </div>
            </header>
            <div className="flex-1 p-4 md:p-8">
                <div className="mx-auto max-w-6xl h-full">
                <ChatInterface targetLanguage={targetLanguage} />
                </div>
            </div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
