'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating scenario prompts for the 'Guess the Imposter' game.
 *
 * - generateImposterScenarios - A function that triggers the scenario generation process.
 * - GenerateImposterScenariosInput - The input type for the generateImposterScenarios function.
 * - GenerateImposterScenariosOutput - The return type for the generateImposterScenarios function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImposterScenariosInputSchema = z.object({
  topic: z.string().describe('The topic or category for the scenarios (e.g., workplace, travel, food).'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe('The difficulty level of the scenarios.'),
  quantity: z.number().min(1).max(10).default(5).describe('The number of scenarios to generate.'),
});
export type GenerateImposterScenariosInput = z.infer<typeof GenerateImposterScenariosInputSchema>;

const GenerateImposterScenariosOutputSchema = z.object({
  scenarios: z.array(
    z.string().describe('A scenario prompt for the "Guess the Imposter" game.')
  ).describe('A list of generated scenario prompts.')
});
export type GenerateImposterScenariosOutput = z.infer<typeof GenerateImposterScenariosOutputSchema>;

export async function generateImposterScenarios(input: GenerateImposterScenariosInput): Promise<GenerateImposterScenariosOutput> {
  return generateImposterScenariosFlow(input);
}

const scenarioPrompt = ai.definePrompt({
  name: 'imposterScenarioPrompt',
  input: {schema: GenerateImposterScenariosInputSchema},
  output: {schema: GenerateImposterScenariosOutputSchema},
  prompt: `You are a game prompt generator for a team building game called "Guess the Imposter".

  The game requires a set of scenario prompts that normal players will act out, while the imposter tries to blend in.
  The scenarios should be related to the following topic: {{{topic}}}.
  The difficulty of the scenarios should be: {{{difficulty}}}.

  Generate {{{quantity}}} scenario prompts suitable for a workplace team building environment. The prompts should be diverse and engaging, and easy to understand.
  Ensure that the scenarios are safe and appropriate for a professional setting.

  Here are some examples of good scenarios:
  - "Point the person whom you'd like to get to the desert island"
  - "How many times a week do you spend doing workout in the gym"
  - "Make a face as if you smell the armpit of a person to your left"

  Return the scenarios as a JSON array of strings.
  `,
});

const generateImposterScenariosFlow = ai.defineFlow(
  {
    name: 'generateImposterScenariosFlow',
    inputSchema: GenerateImposterScenariosInputSchema,
    outputSchema: GenerateImposterScenariosOutputSchema,
  },
  async input => {
    const {output} = await scenarioPrompt(input);
    return output!;
  }
);
