import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ArrowUpRight } from "lucide-react";

export function RecentChats() {
    const chats = [
        { title: "Quantum Physics Explained", excerpt: "You: What are the basic principles..." },
        { title: "History of the Roman Empire", excerpt: "AI: The Roman Empire spanned over..." },
        { title: "Calculus Problem Set", excerpt: "You: Can you help me solve this integral..." },
    ];
    return (
        <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Chats</CardTitle>
                </div>
                <Button asChild size="sm" className="ml-auto gap-1">
                    <Link href="/chat">
                    New Chat
                    <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent className="grid gap-4">
               {chats.map(chat => (
                 <div key={chat.title} className="flex items-center gap-4 p-2 rounded-lg hover:bg-accent/50">
                    <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{chat.title}</p>
                        <p className="text-sm text-muted-foreground">{chat.excerpt}</p>
                    </div>
                    <Link href="/chat" className="ml-auto font-medium">
                        <Button variant="ghost" size="icon">
                             <ArrowUpRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
               ))}
            </CardContent>
        </Card>
    )
}
