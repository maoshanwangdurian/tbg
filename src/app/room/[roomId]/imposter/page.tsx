import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, UserX } from "lucide-react";
import GameTimer from "@/components/game-timer";

const players = [
  { id: 1, name: 'You', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704d`, isImposter: true },
  { id: 2, name: 'Ben', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704e`, isImposter: false },
  { id: 3, name: 'Cathy', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704f`, isImposter: false },
  { id: 4, name: 'Dana', avatar: `https://i.pravatar.cc/150?u=a042581f4e29026704a`, isImposter: false },
];

const scenario = "Point to the person you'd most like to be stuck on a desert island with.";
const currentUser = players[0];

export default function ImposterGamePage() {
  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 gap-6 items-center">
      <Card className="w-full max-w-4xl text-center">
        <CardHeader>
          <div className="flex justify-center items-center gap-4">
            <GameTimer initialMinutes={1} />
          </div>
          <CardTitle className="text-2xl mt-4">
            {currentUser.isImposter ? "You are the Imposter!" : "The Scenario is:"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg md:text-xl text-muted-foreground">
            {currentUser.isImposter ? "Blend in! Try to act like you know the scenario." : scenario}
          </p>
        </CardContent>
      </Card>
      
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {players.map((player) => (
          <Card key={player.id} className={`text-center transition-all duration-300 ${player.isImposter && player.id === currentUser.id ? 'border-destructive border-2 shadow-lg' : ''}`}>
             <CardHeader className="items-center relative">
               {player.isImposter && player.id === currentUser.id && (
                  <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground p-2 rounded-full">
                    <UserX className="h-5 w-5" />
                  </div>
                )}
              <Avatar className="w-24 h-24 border-4 border-white shadow-md">
                 <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="person face"/>
                <AvatarFallback><User /></AvatarFallback>
              </Avatar>
              <CardTitle className="mt-4">{player.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{player.id === currentUser.id ? '(This is you)' : ' '}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
