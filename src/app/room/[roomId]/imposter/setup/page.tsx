import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft } from "lucide-react";
import ScenarioGenerator from "@/components/scenario-generator";

export default function ImposterSetupPage({ params }: { params: { roomId: string } }) {
  return (
    <div className="flex-1 flex flex-col items-center p-4 md:p-6 gap-6">
       <div className="w-full max-w-4xl">
        <Button asChild variant="outline" size="sm">
          <Link href={`/room/${params.roomId}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Lobby
          </Link>
        </Button>
      </div>

      <Card className="w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-3xl">Setup: Guess the Imposter</CardTitle>
          <CardDescription>Configure the game settings and generate scenarios before you start.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label htmlFor="timer" className="text-lg font-medium">Round Timer</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="timer"
                defaultValue={[1]}
                min={1}
                max={5}
                step={1}
              />
              <span className="font-bold w-12 text-center">1 min</span>
            </div>
            <p className="text-sm text-muted-foreground">Set the duration for each discussion round.</p>
          </div>

          <ScenarioGenerator roomId={params.roomId} />

        </CardContent>
      </Card>
    </div>
  );
}
