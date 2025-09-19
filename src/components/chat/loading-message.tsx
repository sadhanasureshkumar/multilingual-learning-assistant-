import { BotIcon } from '@/components/icons';

export const LoadingMessage = () => {
  return (
    <div className="flex items-start gap-4 p-4 animate-pulse">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30">
        <BotIcon className="w-6 h-6 text-primary" />
      </div>
      <div className="rounded-xl px-4 py-3 max-w-xl shadow-sm bg-card text-card-foreground">
        <div className="flex items-center gap-2 h-6">
          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce " style={{animationDelay: '0s'}}></span>
          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{animationDelay: '0.2s'}}></span>
          <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{animationDelay: '0.4s'}}></span>
        </div>
      </div>
    </div>
  );
};
