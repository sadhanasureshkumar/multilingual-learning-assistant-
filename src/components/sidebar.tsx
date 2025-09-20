'use client';

import { cn } from '@/lib/utils';
import { Settings, Languages } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Label } from './ui/label';
import { languageCodes } from '@/lib/languages';

interface AppSidebarProps {
  isOpen: boolean;
  targetLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export function AppSidebar({ isOpen, targetLanguage, onLanguageChange }: AppSidebarProps) {
  return (
    <aside
      className={cn(
        'flex flex-col bg-card border-r transition-all duration-300 ease-in-out',
        isOpen ? 'w-80 p-4' : 'w-0 p-0 overflow-hidden'
      )}
    >
      <div className="flex flex-col gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Settings
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    Model and other settings will be available here.
                </p>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Languages className="w-5 h-5" />
                    Translation
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                 <p className="text-sm text-muted-foreground">
                    Translate the conversation into your preferred language.
                </p>
                 <div className="space-y-2">
                    <Label>Target language</Label>
                    <Select value={targetLanguage} onValueChange={(value) => onLanguageChange(value)}>
                        <SelectTrigger>
                        <SelectValue placeholder="Translation Language" />
                        </SelectTrigger>
                        <SelectContent>
                        {languageCodes.map((lang) => (
                           <SelectItem key={lang.code} value={lang.code}>{lang.name} ({lang.code})</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
      </div>
    </aside>
  );
}
