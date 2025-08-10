// 'use server';

/**
 * @fileOverview Categorizes 'Guess the Imposter' scenarios using AI to filter scenarios suitable for the team's context.
 *
 * - categorizeImposterScenarios - A function that categorizes imposter scenarios.
 * - CategorizeImposterScenariosInput - The input type for the categorizeImposterScenarios function.
 * - CategorizeImposterScenariosOutput - The return type for the categorizeImposterScenarios function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeImposterScenariosInputSchema = z.object({
  scenario: z.string().describe('The scenario to categorize.'),
});
export type CategorizeImposterScenariosInput = z.infer<typeof CategorizeImposterScenariosInputSchema>;

const CategorizeImposterScenariosOutputSchema = z.object({
  category: z
    .string()
    .describe(
      'The category of the scenario.  Possible values include: Work-related, General Knowledge, or Icebreaker.'
    ),
  suitability: z
    .string()
    .describe(
      'An explanation of why the scenario is suitable or unsuitable for team building, with respect to sensitivity.'
    ),
});
export type CategorizeImposterScenariosOutput = z.infer<typeof CategorizeImposterScenariosOutputSchema>;

export async function categorizeImposterScenarios(
  input: CategorizeImposterScenariosInput
): Promise<CategorizeImposterScenariosOutput> {
  return categorizeImposterScenariosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeImposterScenariosPrompt',
  input: {schema: CategorizeImposterScenariosInputSchema},
  output: {schema: CategorizeImposterScenariosOutputSchema},
  prompt: `You are an AI assistant helping to categorize scenarios for the "Guess the Imposter" game, which is played as a team building exercise in the workplace.

  Given the following scenario, determine an appropriate category and explain its suitability for team building. The categories are:
  - Work-related
  - General Knowledge
  - Icebreaker

  Explain the suitability of the scenario for a workplace team building environment, with respect to sensitivity. Scenarios should be fun and engaging without causing discomfort or offense.

  Scenario: {{{scenario}}}
  Category:`, // The model will continue from here.
});

const categorizeImposterScenariosFlow = ai.defineFlow(
  {
    name: 'categorizeImposterScenariosFlow',
    inputSchema: CategorizeImposterScenariosInputSchema,
    outputSchema: CategorizeImposterScenariosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
