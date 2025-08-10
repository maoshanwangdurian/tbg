"use client";

import { useState, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Timer } from "lucide-react";

interface GameTimerProps {
  initialMinutes: number;
}

export default function GameTimer({ initialMinutes }: GameTimerProps) {
  const [seconds, setSeconds] = useState(initialMinutes * 60);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      setSeconds(prevSeconds => prevSeconds - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <Card className="p-3 bg-secondary">
      <div className="flex items-center gap-4 text-secondary-foreground">
        <Timer className="h-8 w-8" />
        <span className="text-4xl font-bold font-mono tracking-wider">
          {String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}
        </span>
      </div>
    </Card>
  );
}
