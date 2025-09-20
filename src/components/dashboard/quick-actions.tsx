import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { Zap, Brain, PenTool, Calendar } from "lucide-react";
import { Button } from "../ui/button";

export function QuickActions() {
    const actions = [
        { title: "Summarize Notes", icon: PenTool, href: "/chat" },
        { title: "Generate Quiz", icon: Brain, href: "/chat" },
        { title: "Explain Concepts", icon: Zap, href: "/chat" },
        { title: "Plan Study Schedule", icon: Calendar, href: "/chat" },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold tracking-tight mb-4">Quick Actions</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {actions.map((action) => (
                    <Card key={action.title} className="bg-card hover:bg-accent/50 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{action.title}</CardTitle>
                            <action.icon className="w-4 h-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <Button size="sm" asChild>
                                <Link href={action.href}>Start</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
