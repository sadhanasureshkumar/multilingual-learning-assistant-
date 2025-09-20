'use client';

import { cn } from '@/lib/utils';
import { Settings, Languages } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Slider } from './ui/slider';

interface AppSidebarProps {
  isOpen: boolean;
  targetLanguage: 'en' | 'ta';
  onLanguageChange: (lang: 'en' | 'ta') => void;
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
            <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="model-file">GPT4All model file</Label>
                    <Input id="model-file" defaultValue="models/llama-2-7b-chat.ggml" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="max-tokens">Max tokens</Label>
                    <Slider id="max-tokens" defaultValue={[256]} max={1024} step={1} />
                    <div className="text-right text-sm text-muted-foreground">256</div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="creativity">Creativity (temperature)</Label>
                    <Slider id="creativity" defaultValue={[0.7]} max={1} step={0.1} />
                    <div className="text-right text-sm text-muted-foreground">0.70</div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="vosk-model">Vosk STT model folder</Label>
                    <Input id="vosk-model" defaultValue="vosk_models/vosk-model-small-sm" />
                </div>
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
                    Argos Translate runs offline. Install language packs once.
                </p>
                <div className="space-y-2">
                    <Label htmlFor="source-lang">Source language code</Label>
                    <Input id="source-lang" defaultValue="auto" />
                </div>
                 <div className="space-y-2">
                    <Label>Target language</Label>
                    <Select value={targetLanguage} onValueChange={(value) => onLanguageChange(value as 'en' | 'ta')}>
                        <SelectTrigger>
                        <SelectValue placeholder="Translation Language" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="en">English (en)</SelectItem>
                        <SelectItem value="ta">Tamil (ta)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
      </div>
    </aside>
  );
}
