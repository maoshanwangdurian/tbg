import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Users, Swords, MicOff, UserX, HelpCircle } from "lucide-react";

const players = [
  { id: 1, name: 'You (Admin)', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: 2, name: 'Ben', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e' },
  { id: 3, name: 'Cathy', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f' },
  { id: 4, name: 'Dana', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704a' },
];

const games = [
  {
    name: "Who Am I?",
    description: "Guess your secret character based on your friends' clues.",
    href: "whoami",
    icon: <HelpCircle className="h-8 w-8" />,
    minPlayers: 2
  },
  {
    name: "Do Not Say",
    description: "Avoid saying your forbidden word while tricking others into saying theirs.",
    href: "donotsay",
    icon: <MicOff className="h-8 w-8" />,
    minPlayers: 2
  },
  {
    name: "Guess the Imposter",
    description: "Figure out who among you doesn't know the secret scenario.",
    href: "imposter/setup",
    icon: <UserX className="h-8 w-8" />,
    minPlayers: 3
  }
];

export default function RoomLobbyPage({ params }: { params: { roomId: string } }) {
  const playerCount = players.length;

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 p-4 md:p-6">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users /> Players ({playerCount})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {players.map(player => (
              <div key={player.id} className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person face" />
                  <AvatarFallback><User /></AvatarFallback>
                </Avatar>
                <span className="font-medium">{player.name}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-3">
        <Card className="h-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Swords /> Choose a Game
            </CardTitle>
            <CardDescription>As the room admin, select a game to start the round.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {games.map(game => (
              <Card key={game.name} className="flex flex-col justify-between hover:border-primary transition-colors">
                <CardHeader className="items-center text-center">
                  <div className="p-3 bg-primary/10 text-primary rounded-lg mb-2">{game.icon}</div>
                  <CardTitle>{game.name}</CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full" disabled={playerCount < game.minPlayers}>
                    <Link href={`/room/${params.roomId}/${game.href}`}>
                      {playerCount < game.minPlayers ? `Needs ${game.minPlayers} players` : "Select Game"}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
