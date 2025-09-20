import { Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";

export const LoadingMessage = () => {
  return (
    <div className="flex items-start gap-4 p-4 animate-pulse">
       <Avatar className="h-8 w-8">
        <AvatarFallback>
            <Bot className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
      <div className="rounded-lg px-4 py-2 max-w-xl bg-secondary text-secondary-foreground">
        <div className="flex items-center gap-2 h-6">
          <span className="w-2 h-2 rounded-full bg-secondary-foreground/50 animate-bounce " style={{animationDelay: '0s'}}></span>
          <span className="w-2 h-2 rounded-full bg-secondary-foreground/50 animate-bounce" style={{animationDelay: '0.2s'}}></span>
          <span className="w-2 h-2 rounded-full bg-secondary-foreground/50 animate-bounce" style={{animationDelay: '0.4s'}}></span>
        </div>
      </div>
    </div>
  );
};
