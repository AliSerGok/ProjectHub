"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useSidebarStore } from "@/stores/use-sidebar-store";

const navLinks = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/projects", label: "Projects", icon: FolderKanban },
];

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();
    const { isOpen, toggle } = useSidebarStore();

    async function handleSignOut() {
        await authClient.signOut();
        router.push("/sign-in");
    }

    return (
        <TooltipProvider delayDuration={0}>
            <aside className={`flex h-screen flex-col border-r bg-sidebar dark:bg-sidebar justify-between sticky top-0 transition-all duration-300 ${isOpen ? "w-64" : "w-16"}`}>
                <div>
                    <div className="flex h-14 items-center justify-between px-4">
                        {isOpen && <span className="font-bold text-lg">ProjectHub</span>}
                        <Button variant="ghost" size="icon" onClick={toggle}>
                            {isOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
                        </Button>
                    </div>

                    <Separator />

                    <nav className="space-y-1 px-2 py-4">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Tooltip key={link.href}>
                                    <TooltipTrigger asChild>
                                        <Link href={link.href}>
                                            <Button
                                                variant={isActive ? "secondary" : "ghost"}
                                                className={`w-full gap-2 ${isOpen ? "justify-start" : "justify-center"}`}
                                            >
                                                <link.icon className="h-4 w-4" />
                                                {isOpen && link.label}
                                            </Button>
                                        </Link>
                                    </TooltipTrigger>
                                    {!isOpen && (
                                        <TooltipContent side="right">
                                            {link.label}
                                        </TooltipContent>
                                    )}
                                </Tooltip>
                            );
                        })}
                    </nav>
                </div>

                <div>
                    <Separator className="bg-black" />

                    <div className={`flex items-center gap-3 p-4 pb-10 ${!isOpen && "justify-center"}`}>
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={session?.user?.image ?? undefined} />
                            <AvatarFallback>
                                {session?.user?.name?.charAt(0)?.toUpperCase() ?? "?"}
                            </AvatarFallback>
                        </Avatar>
                        {isOpen && (
                            <>
                                <div className="flex-1 truncate text-sm">
                                    {!isPending && (session?.user?.name ? session.user.name : "User")}
                                </div>
                                <Button variant="ghost" size="icon" onClick={handleSignOut}>
                                    <LogOut className="h-4 w-4" />
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </aside>
        </TooltipProvider>
    );
}
