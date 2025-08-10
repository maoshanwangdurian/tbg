import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, MicOff } from "lucide-react";

const players = [
  { id: 1, name: 'You', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704d` },
  { id: 2, name: 'Ben', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704e` },
  { id: 3, name: 'Cathy', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704f` },
  { id: 4, name: 'Dana', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704a` },
];

const forbiddenWords: { [key: number]: string } = {
  1: "Basically",
  2: "Like",
  3: "Just",
  4: "Actually"
};

const currentUser = players[0];

export default function DoNotSayPage() {
  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Do Not Say</h1>
        <p className="text-muted-foreground mt-1">Try to get others to say their forbidden word without saying yours!</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {players.map((player) => (
          <Card key={player.id} className="text-center relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            {player.id === currentUser.id && (
              <Badge variant="secondary" className="absolute top-4 right-4">Your Card</Badge>
            )}
            <CardHeader className="items-center">
              <Avatar className="w-24 h-24 border-4 border-white shadow-md">
                <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person face" />
                <AvatarFallback><User /></AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{player.name}</CardTitle>
            </CardHeader>
            <CardContent className="bg-muted/50 p-6 h-full flex flex-col items-center justify-center">
              <MicOff className="w-8 h-8 text-destructive mb-2" />
              <p className="text-sm text-muted-foreground mb-1">Forbidden Word:</p>
              {player.id === currentUser.id ? (
                 <p className="text-lg font-bold text-primary animate-pulse">???</p>
              ) : (
                <p className="text-2xl font-bold text-destructive">{forbiddenWords[player.id]}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
