import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Users, DoorOpen } from "lucide-react";
import Link from "next/link";
import { AppLogo } from "@/components/icons";

export default function DashboardPage() {
  const newRoomId = `room-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 border-b flex items-center gap-4 bg-card">
        <AppLogo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight">TeamUp Games</h1>
      </header>
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="transform hover:scale-105 transition-transform duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary text-primary-foreground rounded-full p-4 w-fit mb-4">
                <Users className="h-10 w-10" />
              </div>
              <CardTitle className="text-2xl">Create a New Room</CardTitle>
              <CardDescription>Start a new game session and invite your team.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild size="lg" className="w-full">
                <Link href={`/room/${newRoomId}`}>Create Room</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transform hover:scale-105 transition-transform duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto bg-accent text-accent-foreground rounded-full p-4 w-fit mb-4">
                <DoorOpen className="h-10 w-10" />
              </div>
              <CardTitle className="text-2xl">Join a Room</CardTitle>
              <CardDescription>Enter a room code to join an existing game.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input type="text" placeholder="Enter room code..." className="flex-1" />
                <Button variant="secondary">Join</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
