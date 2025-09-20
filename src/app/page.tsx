'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  BrainCircuit,
  PanelLeft,
  Search,
  BookOpen,
  ClipboardCheck,
  Zap,
  BotMessageSquare,
} from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { RecentChats } from '@/components/dashboard/recent-chats';
import { StudyTools } from '@/components/dashboard/study-tools';

export default function Home() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background">
      <div className="flex-1">
        <aside
          className={`fixed inset-y-0 left-0 z-10 flex-col border-r bg-card transition-all duration-300 ${
            isSidebarOpen ? 'w-64' : 'w-20'
          }`}
        >
          <div className="flex h-full flex-col items-center gap-4 px-2 py-4 sm:py-5">
            <Link
              href="#"
              className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
              prefetch={false}
            >
              <BrainCircuit className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">Study Copilot</span>
            </Link>
            <nav className="flex flex-col items-center gap-4 sm:gap-6">
              <Link
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                prefetch={false}
              >
                <BookOpen className="h-5 w-5" />
                <span className="sr-only">Dashboard</span>
              </Link>
              <Link
                href="/chat"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                prefetch={false}
              >
                <BotMessageSquare className="h-5 w-5" />
                <span className="sr-only">Chat</span>
              </Link>
            </nav>
          </div>
        </aside>
        <div
          className={`flex flex-col transition-all duration-300 ${
            isSidebarOpen ? 'sm:pl-64' : 'sm:pl-20'
          }`}
        >
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="sm:hidden"
            >
              <PanelLeft className="h-6 w-6" />
              <span className="sr-only">Toggle Sidebar</span>
            </Button>
            <h1 className="text-xl font-semibold md:text-2xl">
              Hello, Student
            </h1>
            <div className="relative ml-auto flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg bg-muted pl-8 md:w-[200px] lg:w-[336px]"
              />
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8">
            <div className="mx-auto grid max-w-6xl gap-6">
              <QuickActions />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <RecentChats />
                <StudyTools />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
