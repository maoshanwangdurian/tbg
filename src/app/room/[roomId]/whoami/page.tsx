"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, HelpCircle } from "lucide-react";
import { useState, useEffect } from 'react';

const characters: { [key: number]: string } = {
  1: "Albert Einstein",
  2: "Cleopatra",
  3: "Sherlock Holmes",
  4: "Wonder Woman"
};

const [players, setPlayers] = useState<Player[]>([]);
const currentUser = players[0];
interface Player {
  id: number;
  name: string;
  avatar: string;
}

export default function WhoAmIPage() {
  useEffect(() => {
    fetch('/api/players')
      .then(res => res.json())
      .then(data => setPlayers(data))
      .catch(err => console.error("Error fetching players:", err));
  }, []);

  return (
    <div className="flex-1 flex flex-col p-4 md:p-6 gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Who Am I?</h1>
        <p className="text-muted-foreground mt-1">Ask yes/no questions to figure out your secret character!</p>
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
            <CardContent className="bg-primary/5 p-6 h-full flex flex-col items-center justify-center">
              <HelpCircle className="w-8 h-8 text-primary mb-2" />
              <p className="text-sm text-muted-foreground mb-1">Secret Character:</p>
              {player.id === currentUser.id ? (
                <p className="text-lg font-bold text-primary animate-pulse">???</p>
              ) : (
                <p className="text-2xl font-bold text-primary">{characters[player.id]}</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
