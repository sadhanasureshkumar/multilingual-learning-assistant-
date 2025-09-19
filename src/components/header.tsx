'use client';

import { BrainCircuit } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface HeaderProps {
    targetLanguage: 'en' | 'ta';
    onLanguageChange: (lang: 'en' | 'ta') => void;
}

export function Header({ targetLanguage, onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between w-full h-16 px-4 border-b shrink-0 bg-background/80 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <BrainCircuit className="w-8 h-8 text-primary" />
        <h1 className="text-xl font-bold font-headline">Multilingual Learning Assistant</h1>
      </div>
      <div>
        <Select value={targetLanguage} onValueChange={(value) => onLanguageChange(value as 'en' | 'ta')}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Translation Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">Translate to English</SelectItem>
            <SelectItem value="ta">Translate to Tamil (தமிழ்)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
