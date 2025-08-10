"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateScenariosAction, Scenario } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, Wand2, CheckCircle2, XCircle, Info, Lightbulb, UserCheck, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Badge } from "./ui/badge";

const formSchema = z.object({
  topic: z.string().min(3, "Topic must be at least 3 characters long."),
  difficulty: z.enum(["easy", "medium", "hard"]),
  quantity: z.coerce.number().min(1).max(10),
});

type FormValues = z.infer<typeof formSchema>;

export default function ScenarioGenerator({ roomId }: { roomId: string }) {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "Workplace",
      difficulty: "easy",
      quantity: 5,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setScenarios([]);
    try {
      const result = await generateScenariosAction(data);
      setScenarios(result);
      toast({
        title: "Success!",
        description: `Generated ${result.length} new scenarios.`,
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Error Generating Scenarios",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Separator />
      <div>
        <h3 className="text-lg font-medium">Generate Scenarios with AI</h3>
        <p className="text-sm text-muted-foreground">
          Create unique and fun scenarios for your team. The AI will categorize them and check for suitability.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="space-y-2">
          <Label htmlFor="topic">Topic</Label>
          <Input id="topic" {...register("topic")} placeholder="e.g., Travel, Food" />
          {errors.topic && <p className="text-xs text-destructive">{errors.topic.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select defaultValue="easy" {...register("difficulty")}>
            <SelectTrigger id="difficulty">
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity</Label>
          <Input id="quantity" type="number" {...register("quantity")} min="1" max="10" />
          {errors.quantity && <p className="text-xs text-destructive">{errors.quantity.message}</p>}
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate
            </>
          )}
        </Button>
      </form>
      
      {scenarios.length > 0 && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generated Scenarios</CardTitle>
              <CardDescription>Review the generated scenarios below. Select the ones you want to use for the game.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {scenarios.map((scenario, index) => (
                <Card key={index} className="p-4">
                   <p className="font-semibold">{scenario.text}</p>
                   <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <Badge variant="outline">
                         <Lightbulb className="w-3 h-3 mr-1.5"/>
                         {scenario.category}
                      </Badge>
                       <span className="flex items-center">
                        <ShieldCheck className="w-4 h-4 mr-1.5 text-green-600"/>
                        {scenario.suitability}
                       </span>
                   </div>
                </Card>
              ))}
            </CardContent>
          </Card>
          <Button asChild size="lg" className="w-full">
            <Link href={`/room/${roomId}/imposter`}>
              <UserCheck className="mr-2 h-5 w-5" />
              Start Game with {scenarios.length} Scenarios
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
