import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { DoorClosed, Share2, Users } from 'lucide-react';
import { AppLogo } from '@/components/icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


export default function RoomLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { roomId: string };
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 border-b flex items-center justify-between bg-card sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <AppLogo className="h-8 w-8 text-primary" />
            <h1 className="text-xl md:text-2xl font-bold tracking-tight hidden sm:block">TeamUp Games</h1>
          </Link>
          <div className="h-6 w-px bg-border hidden sm:block"></div>
          <span className="text-sm text-muted-foreground font-mono bg-muted px-2 py-1 rounded-md">
            Room: {params.roomId}
          </span>
        </div>
        <div className="flex items-center gap-2">
           <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon">
                  <Users className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>4 Players</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                 <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Copy Invite Link</p>
              </TooltipContent>
            </Tooltip>
           <Tooltip>
              <TooltipTrigger asChild>
                 <Button variant="destructive" size="icon" asChild>
                  <Link href="/dashboard">
                    <DoorClosed className="h-4 w-4" />
                  </Link>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Leave Room</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </header>
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}
