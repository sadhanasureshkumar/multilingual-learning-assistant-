import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface ChatMessageProps {
  message: Message;
  onTranslate: (id: string, text: string) => void;
}

export function ChatMessage({ message, onTranslate }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={cn('flex items-start gap-4 p-4', isAssistant ? '' : 'justify-end')}>

      <div className={cn(
          'group relative rounded-lg px-4 py-2 max-w-xl', 
          isAssistant 
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        )}
      >
        <div className="whitespace-pre-wrap">{message.content}</div>
        
        {typeof message.content === 'string' && message.content.length > 0 && (
          <div className={cn(
            "absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity",
            isAssistant ? "-right-12" : "-left-12"
          )}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="icon" variant="ghost" className="rounded-full h-8 w-8" onClick={() => onTranslate(message.id, message.content as string)}>
                    <Languages className="h-4 w-4" />
                    <span className="sr-only">Translate</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Translate</p>
              </TooltipContent>
            </Tooltip>
          </div>
        )}
      </div>
    </div>
  );
}
