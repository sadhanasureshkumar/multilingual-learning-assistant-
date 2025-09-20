import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Layers, ClipboardCheck, ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";

export function StudyTools() {
    const tools = [
        { title: "Flashcard Generator", icon: Layers, href: "/chat" },
        { title: "Plagiarism Checker", icon: ClipboardCheck, href: "/chat" },
    ];
    return (
         <Card>
            <CardHeader>
                <CardTitle>Study Tools</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
                {tools.map(tool => (
                    <div key={tool.title} className="flex items-center gap-4 p-2 rounded-lg hover:bg-accent/50">
                         <div
                            className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"
                        >
                            <tool.icon className="h-6 w-6" />
                        </div>
                        <div className="grid gap-1">
                            <p className="text-sm font-medium">{tool.title}</p>
                        </div>
                        <Link href={tool.href} className="ml-auto">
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
