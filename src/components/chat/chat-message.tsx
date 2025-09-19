import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { BotIcon, UserIcon } from '@/components/icons';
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
    <div className={cn('flex items-start gap-4 p-4', isAssistant ? '' : 'flex-row-reverse')}>
      <div className={cn(
        "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2",
        isAssistant ? "bg-primary/20 border-primary/30" : "bg-accent/20 border-accent/30"
      )}>
        {isAssistant ? 
          <BotIcon className="w-6 h-6 text-primary" /> : 
          <UserIcon className="w-6 h-6 text-accent" />
        }
      </div>

      <div className={cn(
          'group relative rounded-xl px-4 py-3 max-w-xl shadow-sm', 
          isAssistant 
            ? 'bg-card text-card-foreground'
            : 'bg-primary text-primary-foreground'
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
                <Button size="icon" variant="ghost" className="rounded-full" onClick={() => onTranslate(message.id, message.content as string)}>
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
